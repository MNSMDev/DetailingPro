import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { reviews } from './reviews.mjs';
import { resolve, extname, sep } from 'node:path';
const root=resolve('public');
mkdirSync('data',{recursive:true});
const database=new DatabaseSync('data/reviews.sqlite');
if (!database.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='reviews'").get()) {
  database.exec(readFileSync('drizzle/0000_reviews.sql','utf8'));
}
const db={prepare(sql){const statement=database.prepare(sql);return {
  all:()=>({results:statement.all()}),bind:(...values)=>({run:()=>statement.run(...values)})
}}};
const types={html:'text/html',css:'text/css',js:'text/javascript',jpg:'image/jpeg',jpeg:'image/jpeg',ttf:'font/ttf',mp4:'video/mp4',webp:'image/webp',png:'image/png'};
createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://'+req.headers.host);
    if(url.pathname==='/api/reviews'){
      let body='';
      for await(const chunk of req){body+=chunk;if(body.length>10000){res.writeHead(413).end();return;}}
      const response=await reviews(new Request(url,{method:req.method,headers:req.headers,body:req.method==='POST'?body:undefined}),db);
      res.writeHead(response.status,Object.fromEntries(response.headers)).end(await response.text());
      return;
    }
    const file=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
    if(!file.startsWith(root+sep)||!existsSync(file)){res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':types[extname(file).slice(1)]||'application/octet-stream'}).end(readFileSync(file));
  }catch{if(!res.headersSent)res.writeHead(500);res.end();}
}).listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('Detailing Pro: http://localhost:'+(process.env.PORT||3000)));
