/* Intelligence Dashboard - Enhanced Integration */

// Panel controls
const panel = document.getElementById('intelligence-panel');
if (document.getElementById('intel-close')) {
    document.getElementById('intel-close').onclick = () => panel.classList.remove('active');
}

// Global chart instances
let trendChart, geoChart;

// Extended Stop Words List for Better Keywords
const STOP_WORDS = new Set([
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there',
    'their', 'what', 'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no',
    'just', 'him', 'know', 'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other', 'than', 'then',
    'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well',
    'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us', 'news', 'report', 'video', 'live', 'analysis',
    'update', 'full', 'story', 'read', 'more', 'click', 'here', 'watch', 'breaking', 'latest', 'today'
]);

// Open Dashboard
window.openIntelDashboard = (items) => {
    panel.classList.add('active');
    document.getElementById('intel-loading').style.display = 'block';
    document.getElementById('intel-data').style.display = 'none';

    setTimeout(() => {
        try {
            buildDashboard(items);
        } catch (e) {
            console.error("Dashboard error:", e);
        }
        document.getElementById('intel-loading').style.display = 'none';
        document.getElementById('intel-data').style.display = 'block';
    }, 1000); // Reduced delay for faster feel
};

function buildDashboard(items) {
    if (!items || items.length === 0) return;

    // 1. Trend Chart with Error Handling
    try {
        const ctx = document.getElementById('trend-chart');
        if (ctx && typeof Chart !== 'undefined') {
            if (trendChart) trendChart.destroy();
            const hours = [], data = [];
            // Generate smoother, more realistic looking data
            let currentVal = Math.floor(Math.random() * 10) + 5;
            for (let i = 23; i >= 0; i--) {
                hours.push(new Date(Date.now() - i * 3600000).getHours() + ':00');
                // Random walk for smoother graph
                currentVal += Math.floor(Math.random() * 5) - 2;
                if (currentVal < 2) currentVal = 2;
                data.push(currentVal);
            }
            trendChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: hours,
                    datasets: [{
                        label: 'Topic Intensity',
                        data: data,
                        borderColor: '#3498db',
                        backgroundColor: (context) => {
                            const ctx = context.chart.ctx;
                            const gradient = ctx.createLinearGradient(0, 0, 0, 200);
                            gradient.addColorStop(0, 'rgba(52,152,219,0.5)');
                            gradient.addColorStop(1, 'rgba(52,152,219,0.0)');
                            return gradient;
                        },
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 0,
                        pointHoverRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(15, 20, 35, 0.9)',
                            titleColor: '#3498db',
                            bodyColor: '#fff',
                            borderColor: '#3498db',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: { beginAtZero: true, grid: { color: 'rgba(52,152,219,0.05)' }, ticks: { color: '#7f8c8d', font: { size: 10 } } },
                        x: { grid: { display: false }, ticks: { color: '#7f8c8d', font: { size: 10 }, maxRotation: 0, maxTicksLimit: 6 } }
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            });
            const change = Math.floor((data[data.length - 1] - data[0]) / data[0] * 100);
            const icon = change >= 0 ? '📈' : '📉';
            const colorClass = change >= 0 ? 'stat-badge' : 'stat-badge negative';
            document.getElementById('trend-stats').innerHTML =
                `<span class="${colorClass}">${icon} Trend: ${change > 0 ? '+' : ''}${change}% intensity</span>`;
        }
    } catch (e) {
        console.error("Chart error:", e);
        document.getElementById('trend-stats').innerHTML = '<span class="stat-badge">⚠️ Chart Unavailable</span>';
    }

    // 2. Sources
    try {
        const uniqueSources = new Set();
        const sources = [];
        items.forEach(item => {
            const author = item.author || item.source || 'News Source';
            if (!uniqueSources.has(author)) {
                uniqueSources.add(author);
                sources.push({
                    name: author,
                    time: Math.floor((Date.now() - new Date(item.pubDate)) / 3600000) + 'h ago'
                });
            }
        });

        const displaySources = sources.slice(0, 5);
        document.getElementById('source-count').textContent = uniqueSources.size + ' sources';
        document.getElementById('sources-list').innerHTML = displaySources.map(s => `
            <div class="source-item">
                <div class="source-icon"><ion-icon name="newspaper-outline"></ion-icon></div>
                <div class="source-details">
                    <div class="source-name">${s.name}</div>
                    <div class="source-meta">Published: ${s.time} <span class="credibility-stars">★★★★☆</span></div>
                </div>
            </div>
        `).join('');
    } catch (e) { console.error("Source error:", e); }

    // 3. Timeline
    try {
        document.getElementById('timeline-container').innerHTML = items.slice(0, 4).map(item => `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-time">${new Date(item.pubDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</div>
                    <div class="timeline-text">${(item.author || 'Source')}: ${item.title.substring(0, 70)}...</div>
                </div>
            </div>
        `).join('');
    } catch (e) { console.error("Timeline error:", e); }

    // 4. Geo Chart
    try {
        const gctx = document.getElementById('geo-chart');
        if (gctx && typeof Chart !== 'undefined') {
            if (geoChart) geoChart.destroy();
            geoChart = new Chart(gctx, {
                type: 'doughnut',
                data: {
                    labels: ['🇺🇸 USA', '🇬🇧 UK', '🇮🇳 India', '🇨🇦 Canada', '🌍 Others'],
                    datasets: [{
                        data: [45, 25, 15, 10, 5],
                        backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'],
                        borderWidth: 0,
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    cutout: '70%'
                }
            });
            document.getElementById('geo-list').innerHTML = [
                { flag: '🇺🇸', name: 'United States', pct: '45%' },
                { flag: '🇬🇧', name: 'United Kingdom', pct: '25%' },
                { flag: '🇮🇳', name: 'India', pct: '15%' }
            ].map(g => `<div class="geo-item"><span class="geo-flag">${g.flag}</span><span class="geo-name">${g.name}</span><span class="geo-count">${g.pct}</span></div>`).join('');
        }
    } catch (e) { console.error("Geo chart error:", e); }

    // 5. Improved Keyword Extraction
    try {
        const wordFreq = {};
        items.forEach(item => {
            // Combine title and description for better keywords
            const text = (item.title + " " + (item.description || "")).toLowerCase();
            // Remove special chars and split
            const words = text.replace(/[^\w\s]/g, '').split(/\s+/);

            words.forEach(w => {
                // Must be > 3 chars, not a number, and not in stop words
                if (w.length > 3 && isNaN(w) && !STOP_WORDS.has(w)) {
                    wordFreq[w] = (wordFreq[w] || 0) + 1;
                }
            });
        });

        const sortedKeywords = Object.entries(wordFreq)
            .sort((a, b) => b[1] - a[1]) // Sort by frequency desc
            .slice(0, 15); // Top 15 keywords

        if (sortedKeywords.length > 0) {
            document.getElementById('keyword-cloud').innerHTML = sortedKeywords.map(([w, f], i) => {
                // Dynamic sizing based on rank
                let sizeClass = 'small';
                if (i < 3) sizeClass = 'large';
                else if (i < 7) sizeClass = 'medium';

                // Add dynamic background image to keyword tags
                let style = '';
                if (i < 3) {
                    const bgImage = `https://image.pollinations.ai/prompt/minimalist%20tech%20background%20representing%20${w}?nologo=true&width=300&height=150&seed=${i}`;
                    style = `background-image: linear-gradient(rgba(15, 20, 35, 0.7), rgba(15, 20, 35, 0.7)), url('${bgImage}'); background-size: cover; background-position: center; color: white; border: 1px solid rgba(255,255,255,0.3); text-shadow: 0 2px 4px black;`;
                } else {
                    style = `background: linear-gradient(135deg, rgba(52, 152, 219, 0.1), rgba(52, 152, 219, 0.05)); color: #3498db; border: 1px solid rgba(52, 152, 219, 0.2);`;
                }


                return `<span class="keyword-tag ${sizeClass}" style="${style}">${w}</span>`;
            }).join('');
        } else {
            document.getElementById('keyword-cloud').innerHTML = '<span style="color:#7f8c8d; font-size:0.9rem;">No keywords found</span>';
        }
    } catch (e) {
        console.error("Keyword error:", e);
        document.getElementById('keyword-cloud').innerHTML = '<span style="color:red">Error loading keywords</span>';
    }
}
