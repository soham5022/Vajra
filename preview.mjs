import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
const port = Number(process.env.PORT || 5173)
const page = readFileSync(new URL('./index.html', import.meta.url))
createServer((req, res) => {
  if (!['/', '/index.html'].includes(req.url)) return res.writeHead(404).end()
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(page)
}).listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port))
