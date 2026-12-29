/* Run node _inline-home.cjs after changing shared styles or homepage scripts.
   Keep the homepage usable in one HTTP response, including on slow connections. */
const fs = require('node:fs');
const read = file => fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
let html = read('index.html');
function inline(name, tag, files) {
  const start = '<!-- inline:' + name + ' -->';
  const end = '<!-- end:' + name + ' -->';
  const i = html.indexOf(start), j = html.indexOf(end);
  if (i<0 || j<i) throw Error('Missing markers: '+name);
  const blocks = files.map(file => {
    const text = read('assets/'+file).trim();
    if (text.toLowerCase().includes('</'+tag)) throw Error(file);
    return '<'+tag+' data-source="assets/'+file+'">\n'+text+'\n</'+tag+'>';
  });
  html = html.slice(0,i)+[start,...blocks,''].join('\n')+html.slice(j);
}
inline('styles','style',['site.css','home.css']);
inline('scripts','script',['site.js','art.js','home.js']);
fs.writeFileSync('index.html',html);
