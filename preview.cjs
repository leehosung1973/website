const next = require('next');
const http = require('node:http');
const app = next({ dev: true, hostname: 'localhost', port: 3000 });
app.prepare().then(() => {
  http.createServer(app.getRequestHandler()).listen(3000, '127.0.0.1', () => {
    console.log('Bloom AI: http://localhost:3000');
  });
});
