import {readFileSync,writeFileSync} from 'node:fs';
const editor=readFileSync('card-editor.html');
const page=readFileSync('index.html','utf8');
if(!/const ecardSource='[^']*';/.test(page))throw Error('Embedded card editor not found');
writeFileSync('index.html',page.replace(/const ecardSource='[^']*';/,`const ecardSource='${editor.toString('base64')}';`));
