import fs from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
for (const file of process.argv.slice(2)) {
  const data = new Uint8Array(await fs.readFile(file));
  const doc = await getDocument({data, useSystemFonts:true}).promise;
  console.log(`\n===== ${file} · ${doc.numPages} pages =====`);
  for (let n=1;n<=doc.numPages;n++) {
    const page=await doc.getPage(n);
    const content=await page.getTextContent();
    console.log(`\n--- PAGE ${n} ---\n`+content.items.map(x=>x.str).join(' '));
  }
}
