const http = require('http');
const { handleRequest } = require('./routes');

const PORT = process.env.PORT || 3000;

// create the http server and pass every request to our router
const server = http.createServer(async (req, res) => {
  const start = Date.now();

  try {
    const status = await handleRequest(req, res);
    console.log(`${req.method} ${req.url} -> ${status} (${Date.now() - start}ms)`);
  } catch (err) {
    console.error('Server error:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('500 - Internal Server Error');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Routes: /home, /about, /services, /contact, /api/status');
});

// clean shutdown on Ctrl+C
process.on('SIGINT', () => {
  console.log('\nStopping server...');
  server.close(() => process.exit(0));
});
