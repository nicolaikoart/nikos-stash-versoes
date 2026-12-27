// Faz o papel do repositório das versões durante o teste
const http = require('http'); const fs = require('fs'); const crypto = require('crypto'); const [,, dir, versao] = process.argv
const info = (f) => new Promise((res) => { const h = crypto.createHash('sha256'); fs.createReadStream(f).on('data', (b) => h.update(b)).on('end', () => res({ sha256: h.digest('hex'), tamanho: fs.statSync(f).size })) })
const zip = () => dir + '/' + fs.readFileSync(dir + '/modo', 'utf8').trim() + '.zip'
http.createServer(async (q, r) => { const f = zip(); if (/versao\.json/.test(q.url)) return r.end(JSON.stringify({ versao, ...(await info(f)), notas: ['teste'] })); fs.createReadStream(f).pipe(r) }).listen(8977, '127.0.0.1')
