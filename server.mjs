import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));const port=process.env.PORT||3500;
http.createServer((req,res)=>{if(req.url==='/api/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,version:'v11',app:'RoadCrown AI'}));}
if(req.url==='/sw.js'){res.writeHead(200,{'Content-Type':'text/javascript','Service-Worker-Allowed':'/'});return res.end(fs.readFileSync(path.join(root,'public','sw.js')));}
if(req.url.startsWith('/vendor/')){const f=path.join(root,'public','vendor',path.basename(req.url));if(fs.existsSync(f)){res.writeHead(200,{'Content-Type':f.endsWith('.css')?'text/css':'text/javascript'});return res.end(fs.readFileSync(f));}}
const file=path.join(root,'public','index.html');res.writeHead(200,{'Content-Type':'text/html'});res.end(fs.readFileSync(file));}).listen(port,'127.0.0.1',()=>console.log(`RoadCrown AI http://localhost:${port}`));
