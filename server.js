const express = require('express');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;
const projectRoot = __dirname;
const htmlPages = new Set([
    'index.html',
    'account.html',
    'cart.html',
    'contact.html',
    'events.html',
    'feedingequipment.html',
    'foodtreats.html',
    'ourstory.html',
    'subscription.html',
    'team.html'
]);
const allowedOrigins = new Set([
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    process.env.PAWLY_FRONTEND_ORIGIN
].filter(Boolean));

app.use((req, res, next) => {
    const origin = req.get('origin');
    if (allowedOrigins.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
    }
    next();
});

// Serve only the site's public assets and pages, keeping project files private.
for (const assetFolder of ['css', 'js', 'images', 'videos']) {
    app.use(`/${assetFolder}`, express.static(path.join(projectRoot, assetFolder)));
}

app.get('/', (req, res) => {
    res.sendFile(path.join(projectRoot, 'index.html'));
});

app.get('/:page', (req, res, next) => {
    const page = req.params.page.endsWith('.html')
        ? req.params.page
        : `${req.params.page}.html`;

    if (!htmlPages.has(page)) return next();
    res.sendFile(path.join(projectRoot, page));
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/api/pet-fact', async (req, res) => {
    try {
        const response = await fetch('https://dogapi.dog/api/v2/facts?limit=1');
        if (!response.ok) {
            return res.status(502).json({ error: 'The Dog API is unavailable right now.' });
        }

        const result = await response.json();
        const fact = result.data?.[0]?.attributes?.body;
        if (typeof fact !== 'string' || !fact.trim()) {
            return res.status(502).json({ error: 'The Dog API returned no fact.' });
        }

        res.json({ fact });
    } catch (error) {
        console.error('Could not fetch a pet fact:', error);
        res.status(502).json({ error: 'Could not load a pet fact right now.' });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`PAWLY is running at http://localhost:${port}`);
});
