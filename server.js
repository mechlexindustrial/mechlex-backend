/* Server.js with Firebase Integration
 * - Stores news in Firebase Firestore instead of local files
 * - Provides authentication endpoints
 * - Handles comments and bookmarks
 */

require('dotenv').config();
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({ default: f }) => f(...args));
const cors = require('cors');
const cron = require('node-cron');

const PORT = process.env.PORT || 3000;
const REFRESH_MINUTES = parseInt(process.env.REFRESH_MINUTES, 10) || 5;

// Import Firebase Admin (will be initialized after service account setup)
let db, saveArticles, getArticles;
let useFirebase = false;

try {
  const database = require('./database');
  saveArticles = database.saveArticles;
  getArticles = database.getArticles;
  const firebaseAdmin = require('./firebase-admin');
  db = firebaseAdmin.db;
  useFirebase = true;
  console.log('✅ Firebase enabled - using Firestore for storage');
} catch (error) {
  console.warn('⚠️  Firebase not configured yet - using file cache');
  console.warn('   Follow FIREBASE_SETUP.md to enable Firebase');
  useFirebase = false;
}

// Fallback to file cache if Firebase not available
const fs = require('fs').promises;
const path = require('path');
const CACHE_FILE = path.join(__dirname, 'data', 'news_cache.json');
let cache = {};

async function loadCache() {
  if (useFirebase) return; // Skip file cache if using Firebase

  try {
    const txt = await fs.readFile(CACHE_FILE, 'utf8');
    cache = JSON.parse(txt || '{}');
    console.log('📁 File cache loaded');
  } catch (e) {
    cache = {};
    await saveCache();
  }
}

async function saveCache() {
  if (useFirebase) return; // Skip file cache if using Firebase

  try {
    await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
    await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
  } catch (e) {
    console.error('Failed to save cache', e);
  }
}

function buildFeedUrl(category = 'general', hl = 'en', gl = 'US', isSearch = false, q = '') {
  const ceid = `${gl}:${hl}`;
  const baseUrl = 'https://news.google.com/rss';
  if (isSearch && q) {
    return `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
  }
  if (category === 'general') return `${baseUrl}?hl=${hl}&gl=${gl}&ceid=${ceid}`;
  return `${baseUrl}/headlines/section/topic/${category.toUpperCase()}?hl=${hl}&gl=${gl}&ceid=${ceid}`;
}

async function fetchFeed(category = 'general', hl = 'en', gl = 'US', isSearch = false, q = '') {
  const feedUrl = buildFeedUrl(category, hl, gl, isSearch, q);

  const res = await fetch(feedUrl);
  if (!res.ok) throw new Error(`Google News returned ${res.status}`);
  const xml = await res.text();

  const items = parseRss(xml);

  if (items && items.length > 0) {
    const data = { status: 'ok', items: items, feed: { url: feedUrl, title: 'Google News' } };

    // Save to Firebase or file cache
    if (useFirebase) {
      try {
        await saveArticles(category, hl, gl, items);
      } catch (err) {
        console.error('Firebase save failed, using memory cache', err.message);
      }
    } else {
      const key = `${category}|${hl}|${gl}|${isSearch ? 1 : 0}|${q}`;
      cache[key] = { ts: Date.now(), data };
      await saveCache();
    }

    return data;
  }
  throw new Error('No items returned from XML parse');
}

function parseRss(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const content = match[1];

    const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = content.match(/<link>([\s\S]*?)<\/link>/);
    const dateMatch = content.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const sourceMatch = content.match(/<source[^>]*>([\s\S]*?)<\/source>/);
    const descMatch = content.match(/<description>([\s\S]*?)<\/description>/);

    let title = titleMatch ? decodeHtml(titleMatch[1]) : 'No Title';
    const link = linkMatch ? linkMatch[1].trim() : '#';
    const pubDate = dateMatch ? dateMatch[1] : new Date().toISOString();
    let source = sourceMatch ? sourceMatch[1] : '';

    if (!source && title.includes(' - ')) {
      const parts = title.lastIndexOf(' - ');
      if (parts > 0) {
        source = title.substring(parts + 3);
        title = title.substring(0, parts);
      }
    }

    let thumbnail = '';
    if (descMatch) {
      const imgMatch = descMatch[1].match(/src="([^"]+)"/);
      if (imgMatch) thumbnail = imgMatch[1];
    }

    items.push({
      title,
      link,
      pubDate,
      author: source,
      source: source,
      description: descMatch ? decodeHtml(descMatch[1].replace(/<[^>]+>/g, '')) : '',
      enclosure: thumbnail ? { link: thumbnail } : {},
      thumbnail: thumbnail,
      guid: link
    });
  }
  return items;
}

function decodeHtml(html) {
  return html.replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// News API endpoint
app.get('/api/news', async (req, res) => {
  try {
    const { category = 'general', hl = 'en', gl = 'US', isSearch = '0', q = '' } = req.query;

    // Try to get from Firebase first
    if (useFirebase) {
      try {
        const cached = await getArticles(category, hl, gl);
        if (cached && cached.articles && cached.articles.length > 0) {
          // Check if cache is recent (within refresh window)
          const cacheAge = Date.now() - (cached.updatedAt?._seconds * 1000 || 0);
          if (cacheAge < REFRESH_MINUTES * 60 * 1000 * 2) {
            return res.json({
              status: 'ok',
              items: cached.articles,
              feed: { url: '', title: 'Google News' },
              source: 'firebase-cache'
            });
          }
        }
      } catch (err) {
        console.warn('Firebase read failed', err.message);
      }
    } else {
      // Fallback to file cache
      const key = `${category}|${hl}|${gl}|${isSearch === '1' ? 1 : 0}|${q}`;
      const entry = cache[key];

      if (entry && (Date.now() - entry.ts < REFRESH_MINUTES * 60 * 1000 * 2)) {
        return res.json(entry.data);
      }
    }

    // Fetch fresh data
    try {
      const data = await fetchFeed(category, hl, gl, isSearch === '1', q);
      return res.json(data);
    } catch (err) {
      console.warn('Live fetch failed', err.message);

      // Try to return stale cache if available
      if (useFirebase) {
        const cached = await getArticles(category, hl, gl);
        if (cached && cached.articles) {
          return res.json({
            status: 'ok',
            items: cached.articles,
            feed: { url: '', title: 'Google News' },
            source: 'firebase-stale-cache'
          });
        }
      } else {
        const key = `${category}|${hl}|${gl}|${isSearch === '1' ? 1 : 0}|${q}`;
        if (cache[key]) return res.json(cache[key].data);
      }

      return res.status(500).json({ error: 'failed', message: err.message });
    }
  } catch (e) {
    console.error('API error', e);
    res.status(500).json({ error: 'server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    firebase: useFirebase,
    timestamp: new Date().toISOString()
  });
});

// Start server
(async () => {
  await loadCache();

  // Initial warm fetch
  try {
    await fetchFeed('general', 'en', 'US');
    console.log('✅ Initial fetch complete');
  } catch (e) {
    console.warn('⚠️  Initial fetch failed', e.message);
  }

  // Schedule periodic refresh
  const cronExpr = `*/${Math.max(1, REFRESH_MINUTES)} * * * *`;
  cron.schedule(cronExpr, async () => {
    console.log('🔄 Scheduled refresh triggered');
    try {
      await fetchFeed('general', 'en', 'US');
      console.log('✅ Scheduled refresh complete');
    } catch (e) {
      console.error('❌ Scheduled refresh failed', e.message);
    }
  });

  app.listen(PORT, () => {
    console.log(`\n🚀 Blog-Mechlex Server Running!`);
    console.log(`📡 Port: ${PORT}`);
    console.log(`🔄 Refresh: ${REFRESH_MINUTES} minutes`);
    console.log(`🔥 Firebase: ${useFirebase ? 'ENABLED' : 'DISABLED (using file cache)'}`);
    console.log(`\n📂 Open: http://localhost:${PORT}\n`);
  });
})();
