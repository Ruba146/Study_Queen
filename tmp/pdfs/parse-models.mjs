import fs from 'node:fs';
for(const name of ['A','B','C','D']){
 const pages=JSON.parse(fs.readFileSync('tmp/pdfs/model-'+name+'.json','utf8'));const out={mcq:[],trueFalse:[],shortAnswer:[]};let mode='',cur=null,pending=false;
 function save(){if(!cur)return;if(mode==='A'){cur.options=Object.fromEntries(cur.optionLines.map(x=>[x[0],x.slice(3).trim()]));delete cur.optionLines;cur.explanation=(cur.explanation||'').trim();out.mcq.push(cur)}else if(mode==='B'){cur.explanation=(cur.explanation||'').trim();out.trueFalse.push(cur)}else if(mode==='C'){cur.answer=(cur.answer||'').trim();out.shortAnswer.push(cur)}cur=null;pending=false}
 function answerLine(value){const line=value.trim();if(mode==='A'){const m=line.match(/^([A-D])\.\s*(.*)$/i);if(m){cur.answer=m[1].toUpperCase();cur.explanation=(cur.explanation?cur.explanation+' ':'')+m[2]}else cur.explanation=(cur.explanation?cur.explanation+' ':'')+line}else if(mode==='B'){cur.answer=/^true\b/i.test(line);cur.explanation=(cur.explanation?cur.explanation+' ':'')+line.replace(/^(true|false)\s*[.—-]?\s*/i,'')}else cur.answer=(cur.answer?cur.answer+' ':'')+line}
 for(const page of pages)for(const raw of page.split(/\n/)){const line=raw.trim();if(/^SECTION A/i.test(line)){save();mode='A';continue}if(/^SECTION B/i.test(line)){save();mode='B';continue}if(/^SECTION C/i.test(line)){save();mode='C';continue}if(!mode||!line||/^STUDY QUEEN|^CHAPTERS 8|^[0-9]+$/.test(line))continue;
   const m=line.match(/^(\d+)\.\s+(.*)$/);if(m){save();let text=m[2].trim();cur={number:+m[1],question:text};if(mode==='A')cur.optionLines=[];continue}
   if(!cur)continue;
   if(/^Answer:/i.test(line)){const rest=line.replace(/^Answer:/i,'').trim();if(rest){answerLine(rest);pending=false}else pending=true;continue}
   if(pending){answerLine(line);pending=false;continue}
   if(mode==='A'&&/^[A-D]\.\s/.test(line)&&cur.answer===undefined){cur.optionLines.push(line);continue}
   if(cur.answer!==undefined){if(mode==='C')cur.answer+=' '+line;else cur.explanation=(cur.explanation?cur.explanation+' ':'')+line}else cur.question+=' '+line;
 }
 save();
 console.log(name,out.mcq.length,out.trueFalse.length,out.shortAnswer.length,'missing',out.mcq.filter(q=>!q.answer||!q.explanation||Object.keys(q.options||{}).length!==4).length,out.trueFalse.filter(q=>typeof q.answer!=='boolean').length,out.shortAnswer.filter(q=>!q.answer).length);
 console.log('samples',out.mcq[0],out.trueFalse[0],out.shortAnswer.at(-1));
 fs.writeFileSync('src/data/mixedExamModel'+name+'.json',JSON.stringify(out,null,2));
}
