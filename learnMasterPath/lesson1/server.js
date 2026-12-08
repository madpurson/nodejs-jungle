// this is a lesson 1 server.js file
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const server = createServer(async (req, res) => {
  const body = await readFile(new URL('./hello.txt', import.meta.url));
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(body);
});

server.listen(3000, () => console.log('listening on http://localhost:3000'));