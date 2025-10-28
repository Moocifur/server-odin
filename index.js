const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
    let filePath;

    if (req.url === '/') {
        filePath = path.join(__dirname, 'index.html');
    } else if (req.url === '/about') {
        filePath = path.join(__dirname, 'about.html');
    } else if (req.url === '/contact-me') {
        filePath = path.join(__dirname, 'contact-me.html');
    } else {
        filePath = path.join(__dirname, '404.html');
    }

    // Read and serve the file
    fs.readFile(filePath, (err, content) => {
        if (err) {
            // If there's an error reading the file, send a 500 error
            res.writeHead(500, { 'Content-Type': 'text/html'});
            res.end('<h1>500 - Internal Server Error</h1>');
        } else {
            // Successfully read the file, send it back
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
