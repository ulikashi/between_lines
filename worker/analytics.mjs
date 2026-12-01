const day = 86400000;
export class Analytics {
 constructor(ctx) {
  this.sql = ctx.storage.sql;
  this.sql.exec('CREATE TABLE IF NOT EXISTS readers(id INTEGER PRIMARY KEY, first_seen INTEGER, last_seen INTEGER)');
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
   const readers=this.sql.exec(`SELECT count(*) total,count(*) FILTER(WHERE last_seen>=?) active,
    count(*) FILTER(WHERE last_seen<? AND last_seen>=?) cooling,count(*) FILTER(WHERE last_seen<?) sleeping,
    count(*) FILTER(WHERE first_seen>=?) newWeek FROM readers`,now-7*day,now-7*day,now-30*day,now-30*day,now-7*day).one();
   const payments=this.sql.exec(`SELECT count(DISTINCT buyer) FILTER(WHERE paid=1) buyers,
    coalesce(sum(amount) FILTER(WHERE paid=1),0) gross,
    coalesce(sum(amount) FILTER(WHERE paid=1 AND refunded=1),0) refunds,
    coalesce(sum(amount) FILTER(WHERE kind='support' AND paid=1 AND refunded=0),0) donations FROM payments`).one();
   return Response.json({...readers,...payments,now});
  } else return new Response(null,{status:404});
  return new Response(null,{status:204});
 }
}
