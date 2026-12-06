import fs from 'node:fs';
import path from 'node:path';
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.ttf':'font/ttf','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4'};
const files={};
function collect(dir) {
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory()) collect(file);
    else files['/'+path.relative('public',file).split(path.sep).join('/')]=[types[path.extname(file)]??'application/octet-stream',fs.readFileSync(file).toString('base64')];
  }
}
collect('public');
const api=fs.readFileSync('server/reviews.mjs','utf8');
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',api+'\nconst files='+JSON.stringify(files)+';\n'+`
export default { async fetch(request,env) {
  const path=new URL(request.url).pathname;
  if(path==='/api/reviews') return reviews(request,env.DB);
  const file=files[path==='/'?'/index.html':path];
  if(!Array.isArray(file))return new Response('Page unavailable',{status:404});
  return new Response(Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':file[0]}});
}};
`);
