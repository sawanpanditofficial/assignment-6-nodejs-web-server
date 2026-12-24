const path = require('path');
const { serveFile, sendJson } = require('./utils/fileServer');

const viewsDir = path.join(__dirname, 'views');
const publicDir = path.join(__dirname, 'public');

// routes mapped to their html files
const pages = {
  '/': 'home.html',
  '/home': 'home.html',
  '/about': 'about.html',
  '/services': 'services.html',
  '/contact': 'contact.html',
};

async function handleRequest(req, res) {
  // grab only the path part (ignore query params like ?foo=bar)
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let route = url.pathname;

  // strip trailing slash so /about/ works same as /about
  if (route.length > 1 && route.endsWith('/')) {
    route = route.slice(0, -1);
  }

  // this server only serves static pages, so block other methods
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('405 - Method Not Allowed');
    return 405;
  }

  if (route === '/styles.css') {
    await serveFile(res, path.join(publicDir, 'styles.css'), 200);
    return 200;
  }

  // quick health/status endpoint
  if (route === '/api/status') {
    sendJson(res, {
      status: 'running',
      uptimeSeconds: Math.round(process.uptime()),
      routes: Object.keys(pages),
    });
    return 200;
  }

  // check if requested route matches one of our pages
  if (Object.hasOwn(pages, route)) {
    await serveFile(res, path.join(viewsDir, pages[route]), 200);
    return 200;
  }

  // anything else gets the custom 404 page
  await serveFile(res, path.join(viewsDir, '404.html'), 404);
  return 404;
}

module.exports = { handleRequest };
