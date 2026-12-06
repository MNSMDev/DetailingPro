export async function reviews(request, db) {
  const reply = (value, status=200) => Response.json(value, {status, headers:{'Cache-Control':'no-store'}});
  if (request.method === 'GET') {
    const result = await db.prepare('SELECT name, rating, text FROM reviews ORDER BY rowid DESC LIMIT 3').all();
    return reply(result.results);
  }
  if (request.method !== 'POST') return reply({error:'Unsupported method'},405);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({error:'Expected JSON'},415);
  const origin=request.headers.get('origin');
  if(origin && origin!==new URL(request.url).origin) return reply({error:'Invalid origin'},403);
  let data;
  try { data = await request.json(); } catch { return reply({error:'Invalid JSON'},400); }
  const name = typeof data?.name==='string' && data.name.trim();
  const text = typeof data?.text==='string' && data.text.trim();
  if(!name || name.length>50 || !text || text.length>600 || !Number.isInteger(data.rating) ||
     data.rating<1 || data.rating>5 || !/^[a-f0-9-]{36}$/i.test(data.id || '')) return reply({error:'Invalid review'},400);
  await db.prepare('INSERT INTO reviews (id,name,rating,text) VALUES (?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,name,data.rating,text).run();
  return reply({saved:true},201);
}
