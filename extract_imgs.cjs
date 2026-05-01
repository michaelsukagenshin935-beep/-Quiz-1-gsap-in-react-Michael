const fs = require('fs');
const html = fs.readFileSync('xpad.html', 'utf8');
const imgs = [...html.matchAll(/(https:\/\/[^'"]+\.(png|jpg|webp))/g)].map(m => m[1]);
console.log(Array.from(new Set(imgs)).join('\n'));
