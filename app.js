const API_KEY = '0a76043130ea516f15777322fb09798547372295';

// GOOGLE IMAGES API CONFIGURATION
// Follow instructions in google_images_setup.md to get these keys.
const GOOGLE_API_KEY = 'YOUR_GOOGLE_API_KEY_HERE';
const GOOGLE_SEARCH_CX = 'YOUR_SEARCH_ENGINE_ID_HERE';

// Selectors
const newsGrid = document.getElementById('news-grid');
const heroCard = document.getElementById('hero-card');
const tickerContent = document.getElementById('ticker-content');
const trendingList = document.getElementById('trending-list');
const navLinks = document.querySelectorAll('.nav-links a');
const inputSearch = document.getElementById('search-input');
const btnSearch = document.getElementById('search-btn');
const toggleSearch = document.getElementById('search-toggle-btn');
const fabSearch = document.getElementById('fab-search');
const searchBox = document.querySelector('.search-box');
const langList = document.getElementById('lang-list');

// COMPREHENSIVE Languages mapped to Google News Country Codes
const LANGUAGES = [
    // North America
    { code: 'en', country: 'US', name: '🇺🇸 USA' },
    { code: 'en', country: 'CA', name: '🇨🇦 Canada' },
    { code: 'es', country: 'MX', name: '🇲🇽 Mexico' },

    // South America
    { code: 'es', country: 'AR', name: '🇦🇷 Argentina' },
    { code: 'pt', country: 'BR', name: '🇧🇷 Brazil' },
    { code: 'es', country: 'CL', name: '🇨🇱 Chile' },
    { code: 'es', country: 'CO', name: '🇨🇴 Colombia' },
    { code: 'es', country: 'VE', name: '🇻🇪 Venezuela' },
    { code: 'es', country: 'PE', name: '🇵🇪 Peru' },

    // Europe West
    { code: 'en', country: 'GB', name: '🇬🇧 UK' },
    { code: 'fr', country: 'FR', name: '🇫🇷 France' },
    { code: 'de', country: 'DE', name: '🇩🇪 Germany' },
    { code: 'it', country: 'IT', name: '🇮🇹 Italy' },
    { code: 'es', country: 'ES', name: '🇪🇸 Spain' },
    { code: 'pt', country: 'PT', name: '🇵🇹 Portugal' },
    { code: 'nl', country: 'NL', name: '🇳🇱 Netherlands' },
    { code: 'nl', country: 'BE', name: '🇧🇪 Belgium' },
    { code: 'de', country: 'AT', name: '🇦🇹 Austria' },
    { code: 'de', country: 'CH', name: '🇨🇭 Switzerland' },
    { code: 'en', country: 'IE', name: '🇮🇪 Ireland' },

    // Europe Nordic
    { code: 'sv', country: 'SE', name: '🇸🇪 Sweden' },
    { code: 'no', country: 'NO', name: '🇳🇴 Norway' },
    { code: 'da', country: 'DK', name: '🇩🇰 Denmark' },
    { code: 'fi', country: 'FI', name: '🇫🇮 Finland' },

    // Europe East
    { code: 'pl', country: 'PL', name: '🇵🇱 Poland' },
    { code: 'cs', country: 'CZ', name: '🇨🇿 Czech' },
    { code: 'ru', country: 'RU', name: '🇷🇺 Russia' },
    { code: 'uk', country: 'UA', name: '🇺🇦 Ukraine' },
    { code: 'ro', country: 'RO', name: '🇷🇴 Romania' },
    { code: 'el', country: 'GR', name: '🇬🇷 Greece' },
    { code: 'tr', country: 'TR', name: '🇹🇷 Turkey' },

    // Asia East
    { code: 'zh-CN', country: 'CN', name: '🇨🇳 China' },
    { code: 'zh-TW', country: 'TW', name: '🇹🇼 Taiwan' },
    { code: 'zh-HK', country: 'HK', name: '🇭🇰 Hong Kong' },
    { code: 'ja', country: 'JP', name: '🇯🇵 Japan' },
    { code: 'ko', country: 'KR', name: '🇰🇷 Korea' },

    // Asia South
    { code: 'en', country: 'IN', name: '🇮🇳 India (EN)' },
    { code: 'hi', country: 'IN', name: '🇮🇳 India (HI)' },
    { code: 'ur', country: 'PK', name: '🇵🇰 Pakistan' },
    { code: 'bn', country: 'BD', name: '🇧🇩 Bangladesh' },
    { code: 'si', country: 'LK', name: '🇱🇰 Sri Lanka' },

    // Asia Southeast
    { code: 'th', country: 'TH', name: '🇹🇭 Thailand' },
    { code: 'vi', country: 'VN', name: '🇻🇳 Vietnam' },
    { code: 'id', country: 'ID', name: '🇮🇩 Indonesia' },
    { code: 'ms', country: 'MY', name: '🇲🇾 Malaysia' },
    { code: 'en', country: 'SG', name: '🇸🇬 Singapore' },
    { code: 'tl', country: 'PH', name: '🇵🇭 Philippines' },

    // Middle East
    { code: 'ar', country: 'SA', name: '🇸🇦 Saudi' },
    { code: 'ar', country: 'AE', name: '🇦🇪 UAE' },
    { code: 'ar', country: 'EG', name: '🇪🇬 Egypt' },
    { code: 'he', country: 'IL', name: '🇮🇱 Israel' },
    { code: 'fa', country: 'IR', name: '🇮🇷 Iran' },

    // Africa
    { code: 'en', country: 'ZA', name: '🇿🇦 S.Africa' },
    { code: 'en', country: 'NG', name: '🇳🇬 Nigeria' },
    { code: 'en', country: 'KE', name: '🇰🇪 Kenya' },
    { code: 'ar', country: 'MA', name: '🇲🇦 Morocco' },

    // Oceania
    { code: 'en', country: 'AU', name: '🇦🇺 Australia' },
    { code: 'en', country: 'NZ', name: '🇳🇿 New Zealand' }
];

// State
let currentCategory = 'general';
let currentCountry = 'US';
let currentLang = 'en';
let allLanguages = LANGUAGES;
let currentNewsItems = [];

// Auto-refresh config (minutes)
const AUTO_REFRESH_MINUTES = 5; // change to preferred interval
let autoRefreshTimer = null;
let isFetching = false;
let lastFetchSource = 'unknown';
let lastUpdatedTs = null;

function updateLastUpdated(ts = Date.now()) {
    lastUpdatedTs = ts;
    const el = document.querySelector('.live-indicator');
    if (el) {
        const time = new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        el.innerHTML = `<span class="dot"></span> LIVE • Updated ${time}`;
    }
    // Also update source indicator tooltip if present
    const sEl = document.getElementById('source-indicator');
    if (sEl && lastFetchSource) {
        sEl.title = `Source: ${lastFetchSource.charAt(0).toUpperCase() + lastFetchSource.slice(1)} • Updated ${new Date(ts).toLocaleString()}`;
    }
}

function updateSourceIndicator() {
    const el = document.getElementById('source-badge');
    const parent = document.getElementById('source-indicator');
    if (!el) return;
    if (lastFetchSource === 'server') {
        el.textContent = 'Server';
        el.className = 'server';
    } else if (lastFetchSource === 'remote') {
        el.textContent = 'Remote';
        el.className = 'remote';
    } else if (lastFetchSource === 'fallback') {
        el.textContent = 'Fallback';
        el.className = 'fallback';
    } else {
        el.textContent = 'Unknown';
        el.className = '';
    }

    if (parent) {
        const time = lastUpdatedTs ? new Date(lastUpdatedTs).toLocaleString() : 'unknown';
        parent.title = `Source: ${el.textContent} • Updated ${time}`;
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    console.log("Mechlex: App initializing...");

    try {
        setupNav();
        console.log("Nav setup complete");
    } catch (e) { console.error("Nav setup failed", e); }

    try {
        setupSearch();
        console.log("Search setup complete");
    } catch (e) { console.error("Search setup failed", e); }

    try {
        setupRegionSearch();
        renderLanguages();
        console.log("Language setup complete");
    } catch (e) { console.error("Language setup failed", e); }

    try {
        setupAIAnchor();
        console.log("AI Anchor setup complete");
    } catch (e) { console.error("AI Anchor setup failed", e); }

    try {
        setupRefresh();
        console.log("Refresh setup complete");
    } catch (e) { console.error("Refresh setup failed", e); }

    // Load news - try live fetch first and start auto-refresh
    fetchNews(currentCategory);

    // Start periodic refresh
    autoRefreshTimer = setInterval(() => fetchNews(currentCategory), AUTO_REFRESH_MINUTES * 60 * 1000);
});

function setupNav() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            currentCategory = link.getAttribute('data-category');
            fetchNews(currentCategory);
        });
    });
}

function setupSearch() {
    toggleSearch?.addEventListener('click', () => {
        searchBox.classList.toggle('hidden');
        if (!searchBox.classList.contains('hidden')) inputSearch.focus();
    });

    fabSearch?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        searchBox.classList.remove('hidden');
        setTimeout(() => inputSearch.focus(), 500);
    });

    const performSearch = () => {
        const query = inputSearch.value.trim();
        if (query) {
            fetchNews(query, true);
        }
    };

    if (btnSearch) btnSearch.addEventListener('click', performSearch);
    if (inputSearch) inputSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

function setupRegionSearch() {
    const searchInput = document.getElementById('region-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        renderLanguages(e.target.value);
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            renderLanguages('');
        }
    });
}

function renderLanguages(filterText = '') {
    if (!langList) return;

    const filtered = filterText
        ? allLanguages.filter(lang =>
            lang.name.toLowerCase().includes(filterText.toLowerCase()) ||
            lang.country.toLowerCase().includes(filterText.toLowerCase())
        )
        : allLanguages;

    const fullList = [...filtered, ...filtered];

    langList.innerHTML = fullList.map(lang => `
        <span class="lang-pill" onclick="changeRegion('${lang.code}', '${lang.country}')">${lang.name}</span>
    `).join('');

    if (filtered.length === 0) {
        langList.innerHTML = '<span style="color: var(--text-muted); padding: 0 20px;">No regions found. Try "USA" or "India"</span>';
    }
}

window.changeRegion = function (langCode, countryCode) {
    currentLang = langCode;
    currentCountry = countryCode;

    const select = document.querySelector('.goog-te-combo');
    if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change'));
    }

    fetchNews(currentCategory);
}

// Fallback Data
const FALLBACK_NEWS = [
    {
        title: "SpaceX Starship Completes Historic Test Flight",
        pubDate: new Date().toISOString(),
        link: "https://www.spacex.com/updates",
        description: "The massive rocket achieved orbit for the first time, marking a major milestone in space exploration history.",
        author: "SpaceNews",
        enclosure: { link: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800" }
    },
    {
        title: "Apple Announces Revolutionary AI Features for iPhone",
        pubDate: new Date().toISOString(),
        link: "https://www.apple.com/newsroom",
        description: "The new iOS update integrates advanced generative AI directly into the operating system.",
        author: "TechCrunch",
        enclosure: { link: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800" }
    },
    {
        title: "Global Stock Markets Hit Record Highs on Tech Rally",
        pubDate: new Date().toISOString(),
        link: "https://www.bloomberg.com",
        description: "Investors are optimistic about the future of AI and green energy, driving indices to new peaks.",
        author: "Finance Weekly",
        enclosure: { link: "https://images.unsplash.com/photo-1611974765270-ca12586343bb?w=800" }
    },
    {
        title: "Breakthrough in Quantum Computing Error Correction",
        pubDate: new Date().toISOString(),
        link: "https://www.nature.com",
        description: "Researchers have demonstrated a new method to stabilize quantum bits, bringing practical quantum computers closer.",
        author: "Science Daily",
        enclosure: { link: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800" }
    },
    {
        title: "New Electric Vehicle Battery Charges in 5 Minutes",
        pubDate: new Date().toISOString(),
        link: "https://www.reuters.com",
        description: "A startup has unveiled a solid-state battery that promises to eliminate range anxiety for EV owners.",
        author: "AutoWorld",
        enclosure: { link: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800" }
    },
    {
        title: "WHO Declares End to Global Health Emergency",
        pubDate: new Date().toISOString(),
        link: "https://www.who.int",
        description: "After years of coordinated efforts, the organization signals a shift to long-term management of the virus.",
        author: "Health Global",
        enclosure: { link: "https://images.unsplash.com/photo-1584036561566-b93a50208c3c?w=800" }
    },
    {
        title: "NASA Discovers Earth-like Exoplanet in Habitable Zone",
        pubDate: new Date().toISOString(),
        link: "https://www.nasa.gov",
        description: "The new planet, named Kepler-452b, is the closest twin to Earth found so far.",
        author: "NASA",
        enclosure: { link: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800" }
    },
    {
        title: "Bitcoin Surges Past $100,000 Mark",
        pubDate: new Date().toISOString(),
        link: "https://www.coindesk.com",
        description: "Cryptocurrency adoption continues to grow as major institutions embrace digital assets.",
        author: "CryptoNews",
        enclosure: { link: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800" }
    },
    {
        title: "Tesla CyberTruck Production Ramps Up",
        pubDate: new Date().toISOString(),
        link: "https://www.tesla.com",
        description: "Tesla's Gigafactory is now producing thousands of CyberTrucks per week to meet demand.",
        author: "AutoNews",
        enclosure: { link: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800" }
    },
    {
        title: "Google DeepMind Solves 50-Year Math Problem",
        pubDate: new Date().toISOString(),
        link: "https://deepmind.google",
        description: "AI system demonstrates creative reasoning to solve a complex geometry challenge.",
        author: "AI Weekly",
        enclosure: { link: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800" }
    },
    {
        title: "Amazon Drone Delivery Expands to Nationwide",
        pubDate: new Date().toISOString(),
        link: "https://www.aboutamazon.com",
        description: "Prime Air drones will now deliver packages under 5 pounds to customers across the US.",
        author: "Retail Dive",
        enclosure: { link: "https://images.unsplash.com/photo-1506544777-64cfbe1142df?w=800" }
    },
    {
        title: "Major Breakthrough in Nuclear Fusion Energy",
        pubDate: new Date().toISOString(),
        link: "https://www.science.org",
        description: "Scientists achieve net energy gain for the second time, proving viability for clean power.",
        author: "Energy News",
        enclosure: { link: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800" }
    },
    {
        title: "Microsoft Teams Update Adds Holographic Meetings",
        pubDate: new Date().toISOString(),
        link: "https://news.microsoft.com",
        description: "New Mesh integration allows users to join meetings as photorealistic 3D avatars.",
        author: "The Verge",
        enclosure: { link: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800" }
    },
    {
        title: "Sony PlayStation 6 Rumored for 2027 Release",
        pubDate: new Date().toISOString(),
        link: "https://www.ign.com",
        description: "Insiders suggest the next-gen console will focus on cloud gaming and 8K resolution.",
        author: "Gaming Insider",
        enclosure: { link: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800" }
    },
    {
        title: "New Study Links Coffee to Longer Life",
        pubDate: new Date().toISOString(),
        link: "https://www.healthline.com",
        description: "Drinking 3-4 cups of coffee daily is associated with reduced risk of chronic diseases.",
        author: "Wellness Today",
        enclosure: { link: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800" }
    }
];

function useFallbackData() {
    console.log("Using Fallback Data");
    currentNewsItems = FALLBACK_NEWS;
    renderHero(FALLBACK_NEWS[0]);
    // Defer the rest to prioritize Hero paint
    setTimeout(() => {
        renderGrid(FALLBACK_NEWS.slice(1));
        renderTicker(FALLBACK_NEWS);
        renderTrending(FALLBACK_NEWS);
    }, 0);

    // Populate intelligence dashboard and mark last update
    try { if (window.openIntelDashboard) openIntelDashboard(FALLBACK_NEWS); } catch (e) { console.error('Intel open error', e); }
    updateLastUpdated();
}

async function fetchNews(categoryOrQuery, isSearch = false) {
    if (isFetching) return;
    isFetching = true;
    showLoading();

    try {
        let feedUrl;
        const hl = currentLang;
        const gl = currentCountry;
        const ceid = `${gl}:${hl}`;

        if (isSearch) {
            feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(categoryOrQuery)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
            const header = document.querySelector('.section-header h2');
            if (header) header.innerHTML = `<ion-icon name="search"></ion-icon> Results for: "${categoryOrQuery}"`;
        } else {
            const baseUrl = 'https://news.google.com/rss';
            if (categoryOrQuery === 'general') {
                feedUrl = `${baseUrl}?hl=${hl}&gl=${gl}&ceid=${ceid}`;
            } else {
                feedUrl = `${baseUrl}/headlines/section/topic/${categoryOrQuery.toUpperCase()}?hl=${hl}&gl=${gl}&ceid=${ceid}`;
            }

            const header = document.querySelector('.section-header h2');
            if (header && categoryOrQuery === 'general') header.innerHTML = '<ion-icon name="flash"></ion-icon> Latest Updates';
        }

        // Try local proxy endpoint first (if available)
        try {
            const serverUrl = `/api/news?category=${encodeURIComponent(categoryOrQuery || 'general')}&hl=${hl}&gl=${gl}&isSearch=${isSearch ? 1 : 0}&q=${encodeURIComponent(isSearch ? categoryOrQuery : '')}&t=${Date.now()}`;
            const srvRes = await fetch(serverUrl);
            if (srvRes.ok) {
                const srvData = await srvRes.json();
                if (srvData && srvData.items && srvData.items.length > 0) {
                    console.log(`Server returned ${srvData.items.length} items`);
                    const data = srvData;
                    currentNewsItems = data.items;
                    renderHero(data.items[0]);

                    // Defer secondary content
                    setTimeout(() => {
                        renderGrid(data.items.slice(1));
                        renderTicker(data.items);
                        renderTrending(data.items);
                    }, 0);

                    // Update Intelligence dashboard and last-updated timestamp
                    try { if (window.openIntelDashboard) openIntelDashboard(data.items); } catch (e) { console.error('Intel open error', e); }
                    updateLastUpdated();
                    lastFetchSource = 'server';
                    updateSourceIndicator();
                    return;
                }
            } else {
                console.warn('Local API returned non-ok status:', srvRes.status);
            }
        } catch (err) {
            console.warn('Local API fetch failed, falling back to remote RSS:', err);
        }

        const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&api_key=${API_KEY}&t=${Date.now()}`);
        const data = await res.json();

        if (data.status === 'ok' && data.items && data.items.length > 0) {
            currentNewsItems = data.items;
            renderHero(data.items[0]);

            // Defer secondary content
            setTimeout(() => {
                renderGrid(data.items.slice(1));
                renderTicker(data.items);
                renderTrending(data.items);
            }, 0);

            // Update Intelligence dashboard and last-updated timestamp
            try { if (window.openIntelDashboard) openIntelDashboard(data.items); } catch (e) { console.error('Intel open error', e); }
            updateLastUpdated();
            lastFetchSource = 'remote';
            updateSourceIndicator();
        } else {
            console.warn("API returned no items or error, switching to fallback.");
            if (currentCountry !== 'US') {
                console.log("Retrying with US region...");
                currentCountry = "US";
                currentLang = "en";
                fetchNews(categoryOrQuery, isSearch);
            } else {
                useFallbackData();
            }
        }

    } catch (error) {
        console.error('Network Error during fetch:', error);
        useFallbackData();
    } finally {
        isFetching = false;
    }
}

// ==========================================
// DAILY IMAGE GENERATION
// ==========================================

function generateNewsImage(headline, fallbackUrl, type = 'card', index = 0) {
    // If we have an original image from the feed, use it
    if (fallbackUrl && fallbackUrl.includes('http')) {
        return fallbackUrl;
    }

    // Otherwise, use Unsplash for reliable, high-quality images
    const topics = extractImageTopics(headline);
    const category = currentCategory || 'news';

    let query = '';
    if (category === 'technology') {
        query = 'technology,computer,innovation';
    } else if (category === 'business') {
        query = 'business,finance,office';
    } else if (category === 'science') {
        query = 'science,laboratory,research';
    } else if (category === 'health') {
        query = 'healthcare,medical,wellness';
    } else {
        query = 'news,journalism,newspaper';
    }

    const width = type === 'hero' ? 1200 : 600;
    const height = type === 'hero' ? 600 : 400;

    // Use Unsplash Source for reliable images
    // This always returns a valid image
    return `https://source.unsplash.com/random/${width}x${height}/?${query}&sig=${index}`;
}

// ==========================================
// GOOGLE IMAGES INTEGRATION
// ==========================================

async function fetchBetterImage(query, keywords) {
    // 1. Try Google Images (Best Quality, requires Key)
    if (GOOGLE_API_KEY !== 'YOUR_GOOGLE_API_KEY_HERE' && GOOGLE_SEARCH_CX !== 'YOUR_SEARCH_ENGINE_ID_HERE') {
        const googleImg = await fetchGoogleImage(query);
        if (googleImg) return googleImg;
    }

    // 2. Try Wikipedia (Free, no key, good for entities)
    // We search using the most relevant keywords
    const wikiImg = await fetchWikiImage(query);
    if (wikiImg) return wikiImg;

    // 3. Fallback to null (keeps the Pollinations AI image)
    return null;
}

// ==========================================
// GOOGLE IMAGES INTEGRATION
// ==========================================

async function fetchGoogleImage(query) {
    try {
        const url = `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(query)}&cx=${GOOGLE_SEARCH_CX}&key=${GOOGLE_API_KEY}&searchType=image&num=1&safe=active`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.items && data.items.length > 0) {
            return data.items[0].link;
        }
    } catch (error) {
        console.error("Error fetching Google Image:", error);
    }
    return null;
}

// ==========================================
// WIKIPEDIA IMAGE SEARCH (FREE)
// ==========================================

async function fetchWikiImage(query) {
    try {
        // Search for a relevant page first
        // Use the first 3-4 words of the title for better entity matching
        const searchTerms = query.split(/\s+/).slice(0, 4).join(' ');
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrnamespace=0&gsrlimit=1&gsrsearch=${encodeURIComponent(searchTerms)}&prop=pageimages&piprop=original&format=json&origin=*`;

        const res = await fetch(searchUrl);
        const data = await res.json();

        if (data.query && data.query.pages) {
            const pages = Object.values(data.query.pages);
            if (pages.length > 0 && pages[0].original) {
                return pages[0].original.source;
            }
        }
    } catch (error) {
        console.error("Error fetching Wiki Image:", error);
    }
    return null;
}

function extractImageTopics(headline) {
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as'];
    const words = headline.toLowerCase().split(/\s+/);

    const keywords = words
        .filter(word => word.length > 3 && !stopWords.includes(word))
        .slice(0, 3)
        .join(' ');

    return keywords || 'breaking news';
}

function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================

function showLoading() {
    if (newsGrid) {
        newsGrid.innerHTML = `
            <div class="card skeleton"></div>
            <div class="card skeleton"></div>
            <div class="card skeleton"></div>
            <div class="card skeleton"></div>
        `;
    }
    if (heroCard) {
        heroCard.innerHTML = '<div class="skeleton-hero"></div>';
    }
}

function renderHero(item) {
    if (!heroCard || !item) return;

    const imgId = 'hero-img-main';
    let img = generateNewsImage(item.title, item.enclosure?.link, 'hero', 0);

    // Try to fetch better image asynchronously, but don't block rendering
    fetchBetterImage(item.title, null).then(betterImg => {
        if (betterImg) {
            const imgEl = document.getElementById(imgId);
            if (imgEl) {
                imgEl.src = betterImg;
                imgEl.onerror = () => { imgEl.src = img; }; // Fallback on error
            }
        }
    }).catch(() => { }); // Silently fail

    const source = item.author || item.source || 'News Source';
    const date = new Date(item.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    heroCard.innerHTML = `
        <img id="${imgId}" src="${img}" alt="${item.title}" class="hero-img" onerror="this.src='https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800'">
        <div class="hero-overlay">
            <span class="hero-tag">${currentCategory.toUpperCase()}</span>
            <h2 class="hero-title">${item.title}</h2>
            <p class="hero-summary">${item.description || ''}</p>
            <div style="display: flex; gap: 1rem; margin-top: 1rem; align-items: center;">
                <span style="color: #ddd; font-size: 0.9rem;">${source} • ${date}</span>
                <a href="${item.link}" target="_blank" class="card-link" style="color: white; text-decoration: none; background: var(--primary); padding: 8px 20px; border-radius: 25px; font-size: 0.9rem;">
                    Read Full Story <ion-icon name="arrow-forward-outline"></ion-icon>
                </a>
            </div>
        </div>
    `;
}

function renderGrid(items) {
    if (!newsGrid || !items || items.length === 0) return;

    newsGrid.innerHTML = items.map((item, index) => {
        const imgId = `news-img-${index}`;
        const img = generateNewsImage(item.title, item.enclosure?.link, 'card', index + 1);

        // Try better image but don't block
        fetchBetterImage(item.title, null).then(betterImg => {
            if (betterImg) {
                const imgEl = document.getElementById(imgId);
                if (imgEl) {
                    imgEl.src = betterImg;
                    imgEl.onerror = () => { imgEl.src = img; }; // Fallback
                }
            }
        }).catch(() => { }); // Silent fail

        const source = item.author || item.source || 'News Source';
        const timeAgo = getTimeAgo(new Date(item.pubDate));

        // Determine card size class for visual variety
        let cardClass = 'card';
        if (index === 0 || index === 3) cardClass = 'card card-large';
        else if (index % 5 === 0) cardClass = 'card card-featured';

        return `
            <div class="${cardClass}" style="animation: fadeInUp 0.6s ease ${index * 0.1}s both;">
                <div class="card-image-wrapper">
                    <img id="${imgId}" 
                         src="${img}" 
                         alt="${item.title}" 
                         loading="lazy" 
                         onerror="this.src='https://source.unsplash.com/random/600x400/?news&sig=${index}'"
                         class="card-image">
                    <div class="card-category-badge">${currentCategory.toUpperCase()}</div>
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <span class="card-source"><ion-icon name="newspaper-outline"></ion-icon> ${source}</span>
                        <span class="card-time"><ion-icon name="time-outline"></ion-icon> ${timeAgo}</span>
                    </div>
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-summary">${item.description || 'Click to read the full story...'}</p>
                    <a href="${item.link}" target="_blank" class="card-link">
                        Read Full Article <ion-icon name="arrow-forward-outline"></ion-icon>
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

function renderTicker(items) {
    if (!tickerContent || !items || items.length === 0) return;

    const headlines = items.slice(0, 10).map(item => item.title).join(' &nbsp;•&nbsp; ');
    tickerContent.innerHTML = headlines + ' &nbsp;•&nbsp; ' + headlines;
}

function renderTrending(items) {
    if (!trendingList || !items || items.length === 0) return;

    const keywords = {};
    items.forEach(item => {
        const words = item.title.toLowerCase().split(/\s+/);
        words.forEach(word => {
            if (word.length > 4) {
                keywords[word] = (keywords[word] || 0) + 1;
            }
        });
    });

    const trending = Object.entries(keywords)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([word, count]) => `
            <li>
                <span style="color: var(--primary); font-weight: 600; text-transform: capitalize;">${word}</span>
                <span style="color: var(--text-muted); font-size: 0.85rem; float: right;">${count} mentions</span>
            </li>
        `).join('');

    trendingList.innerHTML = trending;
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";

    return Math.floor(seconds) + " seconds ago";
}

// ==========================================
// AI NEWS ANCHOR
// ==========================================

function setupAIAnchor() {
    const fab = document.getElementById('fab-ai');
    const ui = document.getElementById('ai-interface');
    const closeBtn = document.getElementById('ai-close-btn');
    const summarizeBtn = document.getElementById('btn-summarize');
    const listenBtn = document.getElementById('btn-listen');
    const stopBtn = document.getElementById('btn-stop-voice');
    const helpBtn = document.getElementById('btn-help');

    if (!fab) return;

    fab.addEventListener('click', () => {
        ui.classList.remove('hidden');
        // Initial message removed - will be replaced by enhanced welcome
    });

    closeBtn.addEventListener('click', () => {
        ui.classList.add('hidden');
        stopSpeaking();
    });

    summarizeBtn.addEventListener('click', () => {
        generateDailyBriefing();
    });

    listenBtn.addEventListener('click', () => {
        const lastMsg = document.querySelector('.ai-message.bot-message:last-child');
        if (lastMsg) {
            speakText(lastMsg.innerText);
        } else {
            generateDailyBriefing(true);
        }
    });

    stopBtn.addEventListener('click', stopSpeaking);

    if (helpBtn) {
        helpBtn.addEventListener('click', () => {
            showHelpOptions();
        });
    }
}

function setupRefresh() {
    const btn = document.getElementById('manual-refresh');
    if (!btn) return;
    btn.addEventListener('click', () => {
        if (isFetching) return;
        btn.disabled = true;
        btn.classList.add('loading');
        const original = btn.innerHTML;
        btn.innerHTML = '⏳';
        fetchNews(currentCategory);
        // Poll to re-enable the button when fetch completes
        const t = setInterval(() => {
            if (!isFetching) {
                btn.disabled = false;
                btn.classList.remove('loading');
                btn.innerHTML = original;
                clearInterval(t);
            }
        }, 500);
    });
}

function addBotMessage(text) {
    const body = document.getElementById('ai-chat-body');
    const div = document.createElement('div');
    div.className = 'ai-message bot-message';
    div.innerText = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function addUserMessage(text) {
    const body = document.getElementById('ai-chat-body');
    const div = document.createElement('div');
    div.className = 'ai-message user-message';
    div.innerText = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function generateDailyBriefing(autoSpeak = false) {
    if (!currentNewsItems || currentNewsItems.length === 0) {
        addBotMessage("I'm sorry, I don't have any news to summarize right now.");
        return;
    }

    addUserMessage("Summarize today's top news.");

    const topStories = currentNewsItems.slice(0, 5);
    let briefing = "Here is your daily briefing. \n\n";

    topStories.forEach((item, index) => {
        briefing += `Story ${index + 1}: ${item.title}. \n`;
    });

    briefing += "\nThat's all for now. Would you like me to read this to you?";

    const body = document.getElementById('ai-chat-body');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'ai-message bot-message';
    loadingDiv.innerText = 'Analyzing headlines...';
    body.appendChild(loadingDiv);

    setTimeout(() => {
        loadingDiv.remove();
        addBotMessage(briefing);
        if (autoSpeak) speakText(briefing);
    }, 1000);
}

let speechUtterance = null;

function speakText(text) {
    if (!window.speechSynthesis) {
        alert("Text-to-Speech is not supported in this browser.");
        return;
    }

    stopSpeaking();

    const speakableText = text.replace(/Story \d+:/g, "Next headline:").replace(/\n/g, ". ");

    speechUtterance = new SpeechSynthesisUtterance(speakableText);

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha"));
    if (preferredVoice) speechUtterance.voice = preferredVoice;

    speechUtterance.rate = 1.0;
    speechUtterance.pitch = 1.0;

    speechUtterance.onstart = () => {
        document.getElementById('btn-listen').style.display = 'none';
        document.getElementById('btn-stop-voice').style.display = 'flex';
    };

    speechUtterance.onend = () => {
        document.getElementById('btn-listen').style.display = 'flex';
        document.getElementById('btn-stop-voice').style.display = 'none';
    };

    window.speechSynthesis.speak(speechUtterance);
}

function stopSpeaking() {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    document.getElementById('btn-listen').style.display = 'flex';
    document.getElementById('btn-stop-voice').style.display = 'none';
}

// ==========================================
// EMAIL SUBSCRIPTION
// ==========================================

function setupEmailSubscription() {
    const footerEmailInput = document.getElementById('footer-email-input');
    const footerSubscribeBtn = document.getElementById('footer-subscribe-btn');
    const subscriptionMessage = document.getElementById('subscription-message');

    if (!footerSubscribeBtn) return;

    const handleSubscription = async () => {
        const email = footerEmailInput.value.trim();

        if (!email) {
            showSubscriptionMessage('Please enter your email address.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showSubscriptionMessage('Please enter a valid email address.', 'error');
            return;
        }

        footerSubscribeBtn.disabled = true;
        footerSubscribeBtn.innerHTML = '<ion-icon name="hourglass-outline"></ion-icon>';

        try {
            // Send email subscription request
            const mailtoLink = `mailto:mechlex.industrial@gmail.com?subject=Newsletter Subscription&body=New subscriber: ${encodeURIComponent(email)}%0A%0APlease add this email to the newsletter list.`;

            // Open mailto link
            window.location.href = mailtoLink;

            // Show success message
            setTimeout(() => {
                showSubscriptionMessage('✓ Subscription request sent! Check your email client.', 'success');
                footerEmailInput.value = '';
                footerSubscribeBtn.disabled = false;
                footerSubscribeBtn.innerHTML = '<ion-icon name="arrow-forward"></ion-icon>';
            }, 500);

        } catch (error) {
            showSubscriptionMessage('Failed to subscribe. Please try again.', 'error');
            footerSubscribeBtn.disabled = false;
            footerSubscribeBtn.innerHTML = '<ion-icon name="arrow-forward"></ion-icon>';
        }
    };

    footerSubscribeBtn.addEventListener('click', handleSubscription);
    footerEmailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSubscription();
    });

    // Also handle the sidebar newsletter
    const sidebarEmailInput = document.querySelector('.newsletter-widget input[type="email"]');
    const sidebarSubscribeBtn = document.querySelector('.newsletter-widget button');

    if (sidebarSubscribeBtn) {
        sidebarSubscribeBtn.addEventListener('click', () => {
            const email = sidebarEmailInput.value.trim();
            if (email && isValidEmail(email)) {
                const mailtoLink = `mailto:mechlex.industrial@gmail.com?subject=Newsletter Subscription&body=New subscriber: ${encodeURIComponent(email)}`;
                window.location.href = mailtoLink;
                showSubscriptionMessage('✓ Subscription request sent!', 'success');
                sidebarEmailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSubscriptionMessage(message, type) {
    const subscriptionMessage = document.getElementById('subscription-message');
    if (!subscriptionMessage) return;

    subscriptionMessage.textContent = message;
    subscriptionMessage.style.color = type === 'success' ? '#2ecc71' : '#e74c3c';
    subscriptionMessage.style.opacity = '1';

    setTimeout(() => {
        subscriptionMessage.style.opacity = '0';
    }, 5000);
}

// Initialize email subscription on load
document.addEventListener('DOMContentLoaded', () => {
    setupEmailSubscription();
});

// ==========================================
// ENHANCED AI CHATBOT
// ==========================================

// Enhanced chatbot with better conversation
function enhanceChatbot() {
    const fab = document.getElementById('fab-ai');
    const ui = document.getElementById('ai-interface');

    if (!fab) return;

    // Auto-welcome message when page loads
    setTimeout(() => {
        if (!sessionStorage.getItem('chatbotGreeted')) {
            showChatbotPulse();
            sessionStorage.setItem('chatbotGreeted', 'true');
        }
    }, 5000);

    // Add interactive responses
    const chatBody = document.getElementById('ai-chat-body');
    if (chatBody) {
        chatBody.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-action-btn')) {
                const action = e.target.dataset.action;
                handleQuickAction(action);
            }
        });
    }
}

function showChatbotPulse() {
    const fab = document.getElementById('fab-ai');
    fab.style.animation = 'pulse 1s ease-in-out 3';
}

function handleQuickAction(action) {
    switch (action) {
        case 'latest':
            generateDailyBriefing();
            break;
        case 'regional':
            addBotMessage('You can change your region using the "🌍 Choose Your Region" selector at the top of the page. Try clicking on a different country to see news from that region!');
            break;
        case 'categories':
            addBotMessage('We cover multiple categories:\n\n• Technology - Latest tech innovations\n• Finance - Business and markets\n• Science - Scientific discoveries\n• Health - Medical and wellness news\n\nClick on any category in the navigation menu to explore!');
            break;
        case 'help':
            showHelpOptions();
            break;
    }
}

function showHelpOptions() {
    const body = document.getElementById('ai-chat-body');
    const helpDiv = document.createElement('div');
    helpDiv.className = 'ai-message bot-message';
    helpDiv.innerHTML = `
        <p style="margin-bottom: 1rem;"><strong>How can I help you?</strong></p>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <button class="quick-action-btn" data-action="latest" style="background: rgba(52, 152, 219, 0.2); border: 1px solid rgba(52, 152, 219, 0.4); padding: 8px 12px; border-radius: 8px; color: white; cursor: pointer; transition: all 0.3s;">
                📰 Get Latest News Brief
            </button>
            <button class="quick-action-btn" data-action="regional" style="background: rgba(46, 204, 113, 0.2); border: 1px solid rgba(46, 204, 113, 0.4); padding: 8px 12px; border-radius: 8px; color: white; cursor: pointer; transition: all 0.3s;">
                🌍 How to Change Region
            </button>
            <button class="quick-action-btn" data-action="categories" style="background: rgba(155, 89, 182, 0.2); border: 1px solid rgba(155, 89, 182, 0.4); padding: 8px 12px; border-radius: 8px; color: white; cursor: pointer; transition: all 0.3s;">
                📚 Browse Categories
            </button>
        </div>
    `;
    body.appendChild(helpDiv);
    body.scrollTop = body.scrollHeight;
}

// Enhance the initial bot message with better welcome
document.addEventListener('DOMContentLoaded', () => {
    enhanceChatbot();

    // Replace the static welcome message with dynamic one
    setTimeout(() => {
        const chatBody = document.getElementById('ai-chat-body');
        if (chatBody && chatBody.children.length === 1) {
            chatBody.innerHTML = '';
            const welcomeDiv = document.createElement('div');
            welcomeDiv.className = 'ai-message bot-message';
            welcomeDiv.innerHTML = `
                <p style="margin-bottom: 0.5rem;">👋 <strong>Welcome to Mechlex.News!</strong></p>
                <p style="margin-bottom: 1rem;">I'm your AI news assistant. I can help you:</p>
                <ul style="list-style: none; padding-left: 0; margin-bottom: 1rem;">
                    <li style="padding: 4px 0;">✓ Summarize today's top stories</li>
                    <li style="padding: 4px 0;">✓ Read news aloud to you</li>
                    <li style="padding: 4px 0;">✓ Find news from any country</li>
                    <li style="padding: 4px 0;">✓ Explain any feature</li>
                </ul>
                <p style="font-size: 0.9rem; color: #999;">Click "Summarize" below to get started, or click "Help" for more options!</p>
            `;
            chatBody.appendChild(welcomeDiv);
        }
    }, 100);
});

// Add help button functionality
document.addEventListener('DOMContentLoaded', () => {
    const summarizeBtn = document.getElementById('btn-summarize');
    if (summarizeBtn) {
        // Add a help mode
        summarizeBtn.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            showHelpOptions();
        });
    }
});

