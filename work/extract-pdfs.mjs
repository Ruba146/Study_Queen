import fs from 'node:fs';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
for (const chapter of [5,6]) {
 const path=`public/documents/chapter-${chapter}-${chapter===5?'syntax-directed-translation':'intermediate-code-generation'}.pdf`;
 const bytes=new Uint8Array(fs.readFileSync(path));
 const doc=await pdfjs.getDocument({data:bytes}).promise;
 const pages=[];
 for(let n=1;n<=doc.numPages;n++) {const p=await doc.getPage(n);const c=await p.getTextContent();pages.push({page:n,text:c.items.map(x=>x.str).join(' ').replace(/\s+/g,' ').trim()});}
 fs.writeFileSync(`work/chapter-${chapter}-pages.json`,JSON.stringify({pages},null,2));
 console.log('chapter',chapter,'pages',doc.numPages,'first',pages.slice(0,3).map(x=>x.text.slice(0,180)));
}
