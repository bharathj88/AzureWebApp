const http = require('http');
const data = JSON.stringify({ message: 'test' });
const opts = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/agent/chat',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};
const req = http.request(opts, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    console.log('BODY', body);
  });
});
req.on('error', (err) => console.error('ERR', err.message));
req.write(data);
req.end();
