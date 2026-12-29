import fs from 'node:fs';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync('public/documents/compiler-chapter-4-test-bank-version-2.pdf')),useSystemFonts:true}).promise;
let text='';
for(let page=1;page<=pdf.numPages;page++) {
 const loaded=await pdf.getPage(page);
 text+=(await loaded.getTextContent()).items.map(item=>item.str).join(' ')+'\n';
}
text=text.replace(/Compiler Design • Chapter 4 — Syntax Analysis\s*Page\s*\d+/gi,'').replace(/COMPILER DESIGN\s*CHAPTER 4 — SYNTAX ANALYSIS\s*TEST BANK • PURPLE EDITION/gi,'').replace(/Answers and worked solutions appear directly below every question\./gi,'');
const sections=[['mcq','PART I — MULTIPLE CHOICE QUESTIONS (30)','PART II — TRUE / FALSE (20)'],['trueFalse','PART II — TRUE / FALSE (20)','PART III — WRITTEN & APPLIED QUESTIONS (50)'],['written','PART III — WRITTEN & APPLIED QUESTIONS (50)','']];
const out={mcq:[],trueFalse:[],written:[],diagram:[]};
for(const [kind,startMarker,endMarker] of sections){
 const start=text.indexOf(startMarker);const end=endMarker?text.indexOf(endMarker,start+startMarker.length):text.length;
 const section=text.slice(start+startMarker.length,end).replace(/Page\s*\d+/gi,' ');
 const starts=[...section.matchAll(/(?:^|\s)(\d{1,2})\.\s+(?=[A-Z])/g)];
 for(let i=0;i<starts.length;i++){
  const current=starts[i],next=starts[i+1];
  const offset=current.index+(current[0].startsWith(' ')?1:0);
  const segment=section.slice(offset+(current[0].length-(current[0].startsWith(' ')?1:0)),next?next.index:section.length).trim();
  const number=Number(current[1]);
  const answerMatch=segment.match(/\sAnswer:\s*([\s\S]*)$/i);
  let q=(answerMatch?segment.slice(0,answerMatch.index):segment).trim().replace(/\s+/g,' ');
  let answer=(answerMatch?answerMatch[1]:'').trim().replace(/\s+/g,' ');
  if(kind==='mcq')out.mcq.push({number,q,answer});
  else if(kind==='trueFalse'){
   const match=answer.match(/^(True|False)\s*[—–-]?\s*([\s\S]*)$/i);
   out.trueFalse.push({number,q,answer:match?.[1]?.toLowerCase()==='true'?'True':'False',explanation:(match?.[2]||'').replace(/^[\s.]+/,'')});
  } else {
   const item={number,q,guide:answer,chapter:4};
   if(number>=41){item.hint='Answer the prompt and include the requested tree, grammar rewrite, table entries, item-set transition, or parser action.';out.diagram.push(item)}
   else out.written.push(item);
  }
 }
}
fs.writeFileSync('src/data/compilerChapter4TestBankVersion2.json',JSON.stringify(out,null,2));
console.log('counts',Object.fromEntries(Object.entries(out).map(([key,value])=>[key,value.length])));
console.log('first/last',out.mcq[0],out.mcq.at(-1),out.trueFalse.at(-1),out.written.at(-1),out.diagram[0],out.diagram.at(-1));
