const axios = require('axios');
const express = require('express');
const app = express();

app.get('/*', async (req, res) => {
    const targetPath = req.originalUrl;
    const parts = targetPath.split('/').filter(Boolean);
    const subdomain = parts[0];

    if (!subdomain) {
        return res.status(400).json({ error: 'API subdomain missing in path.' });
    }

    const targetUrl = `https://${subdomain}.roblox.com${targetPath}`;
    console.log(`Forwarding request to: ${targetUrl}`);

    try {
        const response = await axios.get(targetUrl, {
            headers: { 'Accept': 'application/json' },
            validateStatus: () => true
        });
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Proxy Error:', error.message);
        res.status(500).json({ error: 'Error occurred in proxy server.' });
    }
});

// Vercel compatibility: export as handler
module.exports = app;