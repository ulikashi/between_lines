import {rules} from './rules.mjs';
export const packs={}; // Versioned SKU -> {marks, pearls, stars}. Set prices before launch.
export async function wallet(tx,now){
 let w=await tx.get('wallet');
 if(!w)w=rules.create((await tx.get('profile'))?.state,now);
 rules.refresh(w,now);
 return w;
}
export function packFor(payload,user){
 const [prefix,owner,sku]=String(payload).split(':');
 if(prefix!=='shop'||owner!==String(user)||payload!=='shop:'+owner+':'+sku)return null;
 return Object.hasOwn(packs,sku)?packs[sku]:null;
}
