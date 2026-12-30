const http = require('http');
const os = require('os');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<html><head><title>NodePOV</title></head><body><h1>NODE_POV_OK</h1><p>host=' + os.hostname() + '</p><p>port=' + port + '</p></body></html>');
});
server.listen(port, '0.0.0.0', () => console.log('listening on ' + port));
