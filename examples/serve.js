import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3333;
const EXAMPLES_DIR = __dirname;
const DIST_DIR = path.join(__dirname, '../packages/core/dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.ts': 'text/typescript; charset=utf-8',
  '.d.ts': 'text/typescript; charset=utf-8',
};

function getMimeType(filePath) {
  for (const [ext, type] of Object.entries(MIME_TYPES)) {
    if (filePath.endsWith(ext)) {
      return type;
    }
  }
  return 'application/octet-stream';
}

function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found\n');
      return;
    }

    const mimeType = getMimeType(filePath);
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let filePath = req.url;

  // Remove query params
  if (filePath.includes('?')) {
    filePath = filePath.split('?')[0];
  }

  // Default to index.html for root
  if (filePath === '/') {
    filePath = '/index.html';
  }

  // Try examples directory first
  const examplesFile = path.join(EXAMPLES_DIR, filePath);
  if (
    examplesFile.startsWith(EXAMPLES_DIR) &&
    fs.existsSync(examplesFile) &&
    fs.statSync(examplesFile).isFile()
  ) {
    serveFile(examplesFile, res);
    return;
  }

  // Try dist directory for built library
  const distFile = path.join(DIST_DIR, filePath);
  if (
    distFile.startsWith(DIST_DIR) &&
    fs.existsSync(distFile) &&
    fs.statSync(distFile).isFile()
  ) {
    serveFile(distFile, res);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end(`404 Not Found: ${req.url}\n`);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Serving from: ${EXAMPLES_DIR}`);
  console.log(`Also serving dist from: ${DIST_DIR}`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
