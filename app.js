const express = require('express');
const lodash = require('lodash');
const axios = require('axios');
const app = express();

// HARDCODED SECRET - VULNERABLE!
const API_KEY = "sk_test_4eC39HqLyjWDarjtT1zdp7dc";
const SECRET_TOKEN = "ghp_abcdefghijklmnopqrstuvwxyz123456";

app.get('/', (req, res) => {
    res.send(`
        <h1>Vulnerable Todo App</h1>
        <p>This app has vulnerabilities for LAB 3</p>
        <p>API Key: ${API_KEY}</p>
        <p>Secret Token: ${SECRET_TOKEN}</p>
    `);
});

app.get('/fetch', async (req, res) => {
    // Vulnerable to SSRF
    const url = req.query.url || 'https://jsonplaceholder.typicode.com/todos/1';
    const response = await axios.get(url);
    res.json(response.data);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Vulnerabilities present:');
    console.log('- Hardcoded API keys');
    console.log('- Outdated packages (lodash 4.17.4, axios 0.18.0)');
    console.log('- SSRF vulnerability');
});