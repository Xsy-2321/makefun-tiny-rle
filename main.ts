import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
let b = '/input/' + readdirSync('/input');
writeFileSync(b.replace(/in/g,'out'), readFileSync(b, 'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,b=>b.length+b[0]))