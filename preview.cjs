// Run with node preview.cjs to view the static website locally.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4'}
http.createServer((req,res) => {
  const url = req.url.split('?')[0]
  const file = url === '/' ? '/index.html' : url
  if (!/^\/(index\.html|style\.css|site\.js|assets\/[a-z0-9-]+\.[a-z0-9]+)$/.test(file)) {
    res.writeHead(404).end()
    return
  }
  const local = path.join(__dirname, file)
  fs.stat(local,(err, stat) => {
    if (err || !stat.isFile()) return res.writeHead(404).end()
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'text/plain','Content-Length':stat.size})
    fs.createReadStream(local).pipe(res)
  })
}).listen(4174,'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:4174/'))

