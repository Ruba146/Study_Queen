import fs from 'node:fs';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

for (let model=1;model<=4;model++) {
 const path=`public/documents/cecs416-detailed-essay-model-${model}.pdf`;
 const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(path)),useSystemFonts:true}).promise;
 let text='';
 for(let page=1;page<=pdf.numPages;page++) {
  const loaded=await pdf.getPage(page);
  text+=(await loaded.getTextContent()).items.map(item=>item.str).join(' ')+'\n';
 }
 text=text.replace(/STUDY QUEEN \| APPLIED MACHINE LEARNING — CECS 416/g,'').replace(/MODEL \d+ \| PAGE \d+/g,'');
 const chunks=[...text.matchAll(/Question\s+(\d+):\s*([\s\S]*?)(?=Question\s+\d+:|$)/g)];
 const questions=chunks.map(match=>{
  const number=Number(match[1]),chunk=match[2].trim();
  const header=chunk.match(/^([^[]+)\[Chapter\s+(\d+)\s*—\s*(\d+)\s*marks?\]\s*([\s\S]*)$/);
  if(!header) throw new Error(`Header parse failed for model ${model} question ${number}: ${chunk.slice(0,100)}`);
  const [,title,chapter,marks,body]=header;
  const answers=[...body.matchAll(/Answer\s*\/\s*Solution:/g)];
  let cursor=0,prompt='',solution='';
  answers.forEach((marker,index)=>{
   const segment=body.slice(cursor,marker.index);
   if(index===0) prompt+=segment;
   else {
    const partStarts=[...segment.matchAll(/(?:^|\s)([a-z])\.\s+(?=[A-Z•])/g)];
    const last=partStarts.at(-1);
    if(!last) { solution+=segment; }
    else {
     const start=last.index+(last[0].startsWith(' ')?1:0);
     solution+=segment.slice(0,start);
     prompt+='\n'+segment.slice(start);
    }
   }
   cursor=marker.index+marker[0].length;
   const next=answers[index+1];
   const nextBoundary=next?body.slice(cursor,next.index).match(/(?:^|\s)([a-z])\.\s+(?=[A-Z•])/g):null;
   if(next&&nextBoundary?.length) {
    const section=body.slice(cursor,next.index);
    const part=[...section.matchAll(/(?:^|\s)([a-z])\.\s+(?=[A-Z•])/g)].at(-1);
    const start=part.index+(part[0].startsWith(' ')?1:0);
    solution+=section.slice(0,start);
    prompt+='\n'+section.slice(start);
    cursor=next.index;
   } else if(!next) solution+=body.slice(cursor);
  });
  const clean=value=>value.replace(/\s+/g,' ').replace(/\s+([.,;:])/g,'$1').trim();
  const formattedSolution=solution.includes('•')?solution.split('•').map(clean).filter(Boolean).map(line=>`• ${line}`).join('\n'):clean(solution);
  return {number,title:title.trim(),chapter:Number(chapter),marks:Number(marks),prompt:clean(prompt),solution:formattedSolution};
 });
 const out={id:`E${model}`,questions};
 fs.writeFileSync(`src/data/detailedEssayModel${model}.json`,JSON.stringify(out,null,2));
 console.log(model,questions.length,questions.map(q=>`${q.chapter}/${q.prompt.length}/${q.solution.length}`).join(' '));
}
