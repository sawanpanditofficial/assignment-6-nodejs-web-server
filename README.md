# Assignment 6 - Node.js Web Server

Simple web server built with the Node.js `http` module for **FreshFold Laundry Services**.

## Files

- `server.js` - starts the HTTP server on port `3000` (or `PORT` env var) and logs requests
- `routes.js` - handles routes, CSS file, status API, and 404 fallback
- `utils/fileServer.js` - async helper to read files with `fs.promises` and send proper `Content-Type`
- `views/` - HTML pages (`home.html`, `about.html`, `services.html`, `contact.html`, `404.html`)
- `public/styles.css` - stylesheet shared by all pages

## How it works

Every request comes into `server.js`, which passes it to `handleRequest` in `routes.js`. The router checks the URL path (ignoring query strings and trailing slashes), serves the matching HTML page asynchronously using `fs.promises.readFile`, and sends the proper status code (`200`, `404`, `405`, or `500`).

## Routes

- `/` and `/home` - Home page (`200`)
- `/about` - About page (`200`)
- `/services` - Laundry services & pricing (`200`)
- `/contact` - Contact page (`200`)
- `/api/status` - JSON server status (`200`)
- Any unknown path - Custom 404 page (`404`)

## Run locally

```bash
npm start
```

If port 3000 is already in use:

```bash
PORT=3001 npm start
```

## Test output

```text
GET /              -> 200 | text/html
GET /home          -> 200 | text/html
GET /about         -> 200 | text/html
GET /services      -> 200 | text/html
GET /contact       -> 200 | text/html
GET /styles.css    -> 200 | text/css
GET /api/status    -> 200 | application/json
GET /invalid-route -> 404 | text/html
POST /home         -> 405 | text/plain
```
