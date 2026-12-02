import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parse} from 'parse5';
test('event advertising belongs only to the host area; guest services stay in their own area',()=>{
 const doc=parse(readFileSync('index.html','utf8')),byId=new Map();
 function walk(node){const id=node.attrs?.find(a=>a.name==='id')?.value;if(id)byId.set(id,node);for(const child of node.childNodes||[])walk(child);}walk(doc);
 function inArea(id,area){let node=byId.get(id);while(node){if(node===byId.get(area))return true;node=node.parentNode;}return false;}
 assert.equal(inArea('promotion-form','content-host'),true);
 assert.equal(inArea('promotion-form','content-guest'),false);
 for(const id of ['customGift','guestMessage','eventCard'])assert.equal(inArea(id,'content-guest'),true);
 assert.ok(byId.get('my-events').attrs.some(a=>a.name==='data-host-only'));
 const config=JSON.parse(readFileSync('vercel.json','utf8'));
 assert.ok(config.rewrites.some(r=>r.source==='/host'&&r.destination==='/index.html'));
 assert.ok(readFileSync('welcome.js','utf8').includes('const direct=hostPage||'));
});
