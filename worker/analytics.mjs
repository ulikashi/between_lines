const day = 86400000;
const historicalProfiles = ["1f22f2e82513f31b41487f314f4e004c0892940a798c7c3e834152b4ffffab30", "51032ff02711dfd17230c41c1c810db7bfa5b563671cb2fa1eeeea3d73ca6062", "a396b2fc73eaf22764282c9d0f021d371447ac189cfe1be39018f7895797f018", "f3d1ac79bea45c79cb3680f4c71e2ab434b8d5b3e6437363a5fa72ecfb42172e"];
export class Analytics {
 constructor(ctx,env) {
  this.env=env;
  this.sql = ctx.storage.sql;
  this.sql.exec('CREATE TABLE IF NOT EXISTS readers(id INTEGER PRIMARY KEY, first_seen INTEGER, last_seen INTEGER)');
  this.sql.exec('CREATE TABLE IF NOT EXISTS matched_profiles(id INTEGER PRIMARY KEY, digest TEXT UNIQUE)');
  this.sql.exec('CREATE TABLE IF NOT EXISTS payments(charge TEXT PRIMARY KEY, buyer INTEGER, amount INTEGER, kind TEXT, paid INTEGER, refunded INTEGER)');
 }
 async fetch(request) {
  const path = new URL(request.url).pathname;
  const now = Date.now();
  if (path === '/visit') {
   const {id} = await request.json();
   this.sql.exec('INSERT INTO readers VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET last_seen=excluded.last_seen',id,now,now);
  } else if (path === '/payment') {
   const {charge,buyer,amount,kind,refund} = await request.json();
   this.sql.exec('INSERT INTO payments VALUES(?,?,?,?,?,?) ON CONFLICT(charge) DO UPDATE SET paid=max(paid,excluded.paid), refunded=max(refunded,excluded.refunded)',charge,buyer,amount,kind,+!refund,+refund);
  } else if (path === '/summary') {
   // Older reader objects have opaque storage IDs. Match them without inventing visit dates.
   for(const {id} of this.sql.exec('SELECT id FROM readers EXCEPT SELECT id FROM matched_profiles').toArray()){
    const objectId=this.env.READERS.idFromName(String(id)).toString();
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(objectId));
    const digest=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
    this.sql.exec('INSERT OR IGNORE INTO matched_profiles VALUES(?,?)',id,digest);
   }
   const unknownActivity=historicalProfiles.filter(hash=>!this.sql.exec('SELECT id FROM matched_profiles WHERE digest=?',hash).toArray().length).length;
   const readers=this.sql.exec(`SELECT count(*) total,count(*) FILTER(WHERE last_seen>=?) active,
    count(*) FILTER(WHERE last_seen<? AND last_seen>=?) cooling,count(*) FILTER(WHERE last_seen<?) sleeping,
    count(*) FILTER(WHERE first_seen>=?) newWeek FROM readers`,now-7*day,now-7*day,now-30*day,now-30*day,now-7*day).one();
   const payments=this.sql.exec(`SELECT count(DISTINCT buyer) FILTER(WHERE paid=1) buyers,
    coalesce(sum(amount) FILTER(WHERE paid=1),0) gross,
    coalesce(sum(amount) FILTER(WHERE paid=1 AND refunded=1),0) refunds,
    coalesce(sum(amount) FILTER(WHERE kind='support' AND paid=1 AND refunded=0),0) donations FROM payments`).one();
   return Response.json({...readers,total:readers.total+unknownActivity,unknownActivity,...payments,now});
  } else return new Response(null,{status:404});
  return new Response(null,{status:204});
 }
}
