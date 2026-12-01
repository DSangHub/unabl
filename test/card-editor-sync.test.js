import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parse} from 'acorn';
test('embedded editor matches the live card checkout source and all inline scripts parse',()=>{
 const page=readFileSync('index.html','utf8'),editor=readFileSync('card-editor.html','utf8');
 const embedded=Buffer.from(page.match(/const ecardSource='([^']*)';/)[1],'base64').toString('utf8');
 assert.equal(embedded,editor);
 assert.match(embedded,/data-stripe-service="blue_card"/);
 assert.doesNotMatch(embedded,/Checkout is coming soon/);
 for(const html of [page,editor])for(const [,attrs,script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
 if(!/src=/.test(attrs))parse(script,{ecmaVersion:'latest',sourceType:attrs.includes('module')?'module':'script'});
 }
});
