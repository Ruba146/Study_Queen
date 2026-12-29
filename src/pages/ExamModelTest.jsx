import React from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,Download,RotateCcw} from 'lucide-react';
import modelA from '../data/compilerMockFinalModelA.json';
import modelB from '../data/compilerMockFinalModelB.json';
import modelC from '../data/compilerMockFinalModelC.json';
import modelD from '../data/compilerMockFinalModelD.json';
import essay1 from '../data/detailedEssayModel1.json';
import essay2 from '../data/detailedEssayModel2.json';
import essay3 from '../data/detailedEssayModel3.json';
import essay4 from '../data/detailedEssayModel4.json';

const models={A:modelA,B:modelB,C:modelC,D:modelD};
const essays={E1:essay1,E2:essay2,E3:essay3,E4:essay4};

export function ExamModelTest(){
 const {modelId=''}=useParams(),normalizedId=modelId.toUpperCase(),essay=essays[normalizedId],model=models[normalizedId];
 if(essay)return <EssayModelScreen key={normalizedId} model={essay} modelId={normalizedId}/>;
 if(!model)return <main className="panel exam-test-page"><h1>Model unavailable</h1><Link to="/exam-models">Back to exam models</Link></main>;
 return <MockFinalScreen key={normalizedId} model={model} modelId={normalizedId}/>;
}

function MockFinalScreen({model,modelId}){
 const [group,setGroup]=React.useState('all'),[answers,setAnswers]=React.useState({}),[submitted,setSubmitted]=React.useState(false);
 const items=group==='all'?model.questions:model.questions.filter(item=>item.type===group),objective=model.questions.filter(item=>item.type==='mcq'||item.type==='trueFalse'),correct=objective.filter(item=>answers[item.number]===item.answer).length;
 const answered=objective.filter(item=>answers[item.number]!==undefined).length;
  const types=[['all','All questions',model.questions.length],['mcq','Multiple choice',model.questions.filter(q=>q.type==='mcq').length],['trueFalse','True / false',model.questions.filter(q=>q.type==='trueFalse').length],['written','Written & drawing',model.questions.filter(q=>q.type==='written').length]];
 const pdf=`/documents/mixed-final-exam-model-${modelId.toLowerCase()}.pdf`;
 return <main className="exam-test-page">
  <header className="panel exam-test-heading"><div><span className="eyebrow">COMPILER CONSTRUCTION · MOCK FINAL · CHAPTERS 4–6</span><h1>Mock final · Model {modelId}</h1><p>Answer the exact questions in the supplied model, then submit to review its solutions.</p></div><div className="exam-test-heading-actions"><a className="resource-link" href={pdf} download><Download size={16}/> Download PDF</a><Link className="resource-link" to="/exam-models"><ArrowLeft size={15}/> All models</Link></div></header>
  <section className="panel exam-test-status"><div><b>{answered} / {objective.length}</b><span>objective questions answered</span></div><div><b>{model.totalMarks} marks</b><span>total available</span></div>{submitted?<div className="exam-test-score"><b>{correct} / {objective.length}</b><span>objective score</span></div>:<button className="primary" type="button" disabled={answered<objective.length} onClick={()=>setSubmitted(true)}>Submit test</button>}{submitted&&<button className="exam-test-reset" type="button" onClick={()=>{setAnswers({});setSubmitted(false);setGroup('all')}}><RotateCcw size={15}/> Retake</button>}</section>
  <nav className="tabs ml-bank-tabs exam-test-tabs">{types.map(([key,label,count])=><button key={key} type="button" className={group===key?'active':''} onClick={()=>setGroup(key)}>{label} · {count}</button>)}</nav>
  <div className="ml-bank-list">{items.map(item=>{
   const key=item.number,choice=answers[key],options=item.type==='mcq'?Object.entries(item.options):item.type==='trueFalse'?[['True','True'],['False','False']]:[],isCorrect=item.type==='mcq'||item.type==='trueFalse'?choice===item.answer:false;
   return <article className="panel ml-bank-question exam-test-question" key={key}>
    <div className="eyebrow">QUESTION {String(item.number).padStart(2,'0')} · {item.marks} {item.marks===1?'MARK':'MARKS'} · {item.type==='mcq'?'MULTIPLE CHOICE':item.type==='trueFalse'?'TRUE / FALSE':item.diagram?'DRAWING':'WRITTEN'}</div><h3>{item.question}</h3>
    {options.length>0&&<div className="nb-quiz-options">{options.map(([value,label])=><button key={value} type="button" className={choice===value?'chosen':''} disabled={submitted} onClick={()=>setAnswers(prev=>({...prev,[key]:value}))}><b>{item.type==='mcq'?value.toUpperCase():label}</b>{item.type==='mcq'?label:''}</button>)}</div>}
    {submitted&&item.type!=='written'&&<div className={'nb-quiz-feedback '+(isCorrect?'correct':'incorrect')}><b>{isCorrect?'Correct':'Review your answer'}</b>{item.type==='mcq'&&<p><b>Correct answer:</b> {item.answer}. {item.options[item.answer]}</p>}{item.type==='trueFalse'&&<p><b>Correct answer:</b> {item.answer}</p>}<p>{item.solution}</p></div>}
    <details className="exam-model-solution"><summary>Show solution</summary>{item.diagram&&<MockFinalDiagram modelId={modelId} number={item.number}/>}<p>{item.solution}</p></details>
   </article>
  })}</div>
  {!submitted&&<section className="panel exam-test-submit"><p>Answer the multiple-choice and true/false questions before submitting. Open any written or drawing solution whenever you need it.</p><button type="button" className="primary" disabled={answered<objective.length} onClick={()=>setSubmitted(true)}>Submit objective questions</button></section>}
 </main>
}

function MockFinalDiagram({modelId,number}){
 const common={stroke:'#81519b',fill:'#fff',text:'#3e2450'},edge=(x1,y1,x2,y2)=><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#956dab" strokeWidth="3" markerEnd="url(#mock-arrow)"/>,box=(x,y,w,h,label,color=common.stroke)=><g><rect x={x} y={y} width={w} height={h} rx="12" fill={common.fill} stroke={color} strokeWidth="2.5"/><text x={x+w/2} y={y+h/2+6} textAnchor="middle" fill={common.text} fontSize="17" fontWeight="700">{label}</text></g>,circle=(x,y,label,color=common.stroke)=><g><circle cx={x} cy={y} r="27" fill="#f2e6f8" stroke={color} strokeWidth="3"/><text x={x} y={y+6} textAnchor="middle" fill={common.text} fontSize="17" fontWeight="700">{label}</text></g>;
 let title='Worked diagram',art=null;
 if(modelId==='A'&&number===4){title='L-attributed dependency arrows';art=<>{edge(270,100,390,220)}{edge(530,100,410,220)}{circle(250,80,'A.env')}{circle(550,80,'B.type')}{circle(400,250,'C.inh','#24a477')}</>}
 if(modelId==='A'&&number===8){title='NFA subset-construction example';art=<>{edge(230,175,520,95)}{edge(230,175,520,245)}{circle(200,175,'{1}')}{circle(560,95,'{1}')}{circle(560,245,'{2,3}','#24a477')}{box(580,285,140,48,'accepting','#24a477')}</>}
 if(modelId==='B'&&number===2){title='Syntax tree for (a + b) * c';art=<>{edge(400,95,250,170)}{edge(400,95,550,170)}{edge(250,215,180,275)}{edge(250,215,320,275)}{circle(400,75,'*','#d94b9a')}{circle(250,190,'+','#d94b9a')}{circle(550,190,'c')}{circle(180,295,'a')}{circle(320,295,'b')}</>}
 if(modelId==='C'&&number===1){title='While-loop control flow';art=<>{edge(400,100,245,180)}{edge(400,100,570,180)}{edge(245,220,245,265)}{edge(245,265,400,265)}{edge(400,265,400,100)}{box(325,55,150,48,'Test C')}{box(170,175,150,48,'true → S','#24a477')}{box(500,175,150,48,'false → exit','#d94b9a')}{box(170,265,150,48,'Body S','#24a477')}</>}
 if(modelId==='C'&&number===6){title='DAG sharing the common subexpression a + b';art=<>{edge(400,100,335,165)}{edge(400,100,465,165)}{edge(400,205,300,280)}{edge(400,205,500,280)}{circle(400,75,'*','#d94b9a')}{circle(400,185,'+','#24a477')}{circle(300,305,'a')}{circle(500,305,'b')}{box(565,155,170,58,'shared node','#24a477')}</>}
 if(modelId==='D'&&number===2){title='Accepting DFA subset';art=<>{edge(240,175,440,175)}{circle(200,175,'{1}')}{circle(480,175,'{1,3}','#24a477')}{box(575,145,150,60,'accepting','#24a477')}</>}
 if(modelId==='D'&&number===4){title='Quadruple representation';art=<>{[['op','arg1','arg2','result'],['−','a','b','t1'],['+','t1','c','t2']].map((row,i)=><g key={i}>{row.map((value,j)=>box(85+j*165,70+i*75,145,55,value,i===0?'#81519b':'#d4b7df'))}</g>)}</>}
 if(modelId==='D'&&number===15){title='Precedence tree for a + b * c';art=<>{edge(400,95,250,165)}{edge(400,95,550,165)}{edge(550,210,485,270)}{edge(550,210,615,270)}{circle(400,75,'+','#d94b9a')}{circle(250,185,'a')}{circle(550,185,'*','#d94b9a')}{circle(485,290,'b')}{circle(615,290,'c')}</>}
 return <figure className="mock-final-diagram"><svg viewBox="0 0 800 370" role="img" aria-label={title}><defs><marker id="mock-arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#956dab"/></marker></defs><rect x="2" y="2" width="796" height="366" rx="18" fill="#fcf7ff" stroke="#e6d7ee"/><text x="400" y="35" textAnchor="middle" fill="#54296c" fontSize="19" fontWeight="750">{title}</text>{art}</svg><figcaption>{title}</figcaption></figure>;
}

function EssayModelScreen({model,modelId}){
 const counts={mcq:model.questions.filter(question=>question.type==='mcq').length,trueFalse:model.questions.filter(question=>question.type==='trueFalse').length,written:model.questions.filter(question=>question.type==='written').length};
 const pdf=`/documents/advanced-mock-exam-${modelId.slice(1).toLowerCase()}.pdf`;
 return <main className="exam-test-page">
  <header className="panel exam-test-heading"><div><span className="eyebrow">COMPILER CONSTRUCTION · ADVANCED MOCK EXAM · CHAPTERS 4–6</span><h1>{model.title}</h1><p>All 30 questions from the supplied exam. Open a question’s solution to check the answer and reasoning.</p></div><div className="exam-test-heading-actions"><a className="resource-link" href={pdf} download><Download size={16}/> Download PDF</a><Link className="resource-link" to="/exam-models"><ArrowLeft size={15}/> All models</Link></div></header>
  <section className="panel exam-test-status"><div><b>{model.questions.length}</b><span>questions</span></div><div><b>{counts.mcq}</b><span>multiple choice</span></div><div><b>{counts.trueFalse}</b><span>true / false</span></div><div><b>{counts.written}</b><span>written & applied</span></div></section>
  <div className="ml-bank-list essay-test-list">{model.questions.map(question=><article className="panel ml-bank-question essay-test-question" key={question.number}>
   <div className="eyebrow">QUESTION {String(question.number).padStart(2,'0')} · {question.type==='mcq'?'MULTIPLE CHOICE':question.type==='trueFalse'?'TRUE / FALSE':question.diagram?'DRAWING / APPLICATION':'WRITTEN'}</div><h3 className="essay-question-prompt">{question.question}</h3>
   {question.type==='mcq'&&<div className="nb-quiz-options advanced-exam-options">{Object.entries(question.options).map(([key,value])=><div key={key}><b>{key}.</b> {value}</div>)}</div>}
   <details className="exam-model-solution"><summary>Show answer and solution</summary>
    {(question.type==='mcq'||question.type==='trueFalse')&&<p className="advanced-exam-answer"><b>Correct answer: {question.answer}{question.type==='mcq'?`. ${question.options[question.answer]}`:''}</b></p>}
    {question.diagram&&<AdvancedExamAnswerDiagram modelId={modelId} question={question}/>}
    <p>{question.solution}</p>
   </details>
  </article>)}</div>
 </main>
}

function AdvancedExamAnswerDiagram({modelId,question}){
 const {number,solution}=question,edge=(x1,y1,x2,y2)=><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#956dab" strokeWidth="3" markerEnd="url(#advanced-arrow)"/>,node=(x,y,label,color='#81519b')=><g><rect x={x-65} y={y-22} width="130" height="44" rx="12" fill="#fff" stroke={color} strokeWidth="2.5"/><text x={x} y={y+6} textAnchor="middle" fill="#43205e" fontSize="15" fontWeight="700">{label}</text></g>;
 let title='Worked diagram',art=null;
 if(modelId==='E1'&&number===17){title='Precedence tree for (a + b * c) - d';art=<>{edge(400,85,245,155)}{edge(400,85,555,155)}{edge(245,195,175,265)}{edge(245,195,315,265)}{edge(315,305,280,345)}{edge(315,305,350,345)}{node(400,65,'−','#d94b9a')}{node(245,175,'+')}{node(555,175,'d')}{node(175,285,'a')}{node(315,285,'*','#d94b9a')}{node(280,345,'b')}{node(350,345,'c')}</>}
 if(modelId==='E3'&&number===8){title='Parse tree for (a+b)*(c-d)';art=<>{edge(400,85,245,155)}{edge(400,85,555,155)}{edge(245,195,175,265)}{edge(245,195,315,265)}{edge(555,195,485,265)}{edge(555,195,625,265)}{node(400,65,'*','#d94b9a')}{node(245,175,'+')}{node(555,175,'−')}{node(175,285,'a')}{node(315,285,'b')}{node(485,285,'c')}{node(625,285,'d')}</>}
 if(modelId==='E4'&&number===3){title='Abstract syntax tree for (p+q)/(r-s)';art=<>{edge(400,85,245,155)}{edge(400,85,555,155)}{edge(245,195,175,265)}{edge(245,195,315,265)}{edge(555,195,485,265)}{edge(555,195,625,265)}{node(400,65,'/','#d94b9a')}{node(245,175,'+')}{node(555,175,'−')}{node(175,285,'p')}{node(315,285,'q')}{node(485,285,'r')}{node(625,285,'s')}</>}
 if((modelId==='E2'&&number===7)){
  title='DAG with one shared multiplication node';art=<>{edge(220,95,400,165)}{edge(580,95,400,165)}{edge(400,210,300,285)}{edge(400,210,500,285)}{edge(400,210,630,285)}{node(220,75,'u')}{node(580,75,'v')}{node(400,185,'M = u × v','#24a477')}{node(300,305,'+','#d94b9a')}{node(500,305,'+','#d94b9a')}{node(630,305,'w')}</>;
 }
 if(question.question.toLowerCase().includes('dependency graph')){
  title='Attribute dependency graph';
  const pairs=[...solution.matchAll(/([A-Za-z][\w.]*?)\s*→\s*([A-Za-z][\w.]*?)(?=\s*(?:[,;.\s]|$))/g)].map(match=>[match[1],match[2]]);
  const names=[...new Set(pairs.flat())],positions=names.map((name,index)=>({name,x:145+(index%4)*170,y:125+Math.floor(index/4)*125}));
  if(pairs.length){art=<>{pairs.map(([from,to],index)=>{const a=positions.find(p=>p.name===from),b=positions.find(p=>p.name===to);return a&&b?<g key={index}>{edge(a.x,a.y+25,b.x,b.y-25)}<title>{from} depends on {to}</title></g>:null})}{positions.map(p=><g key={p.name}><circle cx={p.x} cy={p.y} r="30" fill="#f2e6f8" stroke="#81519b" strokeWidth="2.5"/><text x={p.x} y={p.y+5} textAnchor="middle" fill="#43205e" fontSize="13" fontWeight="700">{p.name}</text></g>)}</>}
 }
 if(!art){
  const entries=solution.split(/;\s*/).map(text=>text.trim()).filter(Boolean).slice(0,6);
  const labels=entries.length?entries:['Review the worked steps below'];
  title=question.question.match(/draw|graph|tree|diagram/i)?.[0]||'Worked answer steps';
  art=<>{labels.map((label,index)=><g key={index}>{index>0&&edge(400,88+(index-1)*47,400,102+index*47)}{node(400,80+index*55,label.length>34?`${label.slice(0,31)}…`:label,index===0?'#24a477':'#81519b')}</g>)}</>;
 }
 return <figure className="mock-final-diagram advanced-answer-diagram"><svg viewBox="0 0 800 390" role="img" aria-label={title}><defs><marker id="advanced-arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#956dab"/></marker></defs><rect x="2" y="2" width="796" height="386" rx="18" fill="#fcf7ff" stroke="#e6d7ee"/><text x="400" y="35" textAnchor="middle" fill="#54296c" fontSize="19" fontWeight="750">{title}</text>{art}</svg><figcaption>Worked answer diagram</figcaption></figure>
}
