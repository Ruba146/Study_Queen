import React from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,Download,RotateCcw} from 'lucide-react';
import modelA from '../data/mixedExamModelA.json';
import modelB from '../data/mixedExamModelB.json';
import modelC from '../data/mixedExamModelC.json';
import modelD from '../data/mixedExamModelD.json';
import essay1 from '../data/detailedEssayModel1.json';
import essay2 from '../data/detailedEssayModel2.json';
import essay3 from '../data/detailedEssayModel3.json';
import essay4 from '../data/detailedEssayModel4.json';

const models={A:modelA,B:modelB,C:modelC,D:modelD};
const essays={E1:essay1,E2:essay2,E3:essay3,E4:essay4};
const groups=[['mcq','Multiple choice',30],['trueFalse','True / false',20],['shortAnswer','Written questions',50]];

export function ExamModelTest(){
 const {modelId=''}=useParams();
 const normalizedId=modelId.toUpperCase();
 const essay=essays[normalizedId];
 const model= models[normalizedId];
 const [group,setGroup]=React.useState('mcq'),[answers,setAnswers]=React.useState({}),[submitted,setSubmitted]=React.useState(false);
 if(essay)return <EssayModelScreen key={normalizedId} model={essay} modelId={normalizedId}/>;
 if(!model)return <main className="panel exam-test-page"><h1>Model unavailable</h1><Link to="/exam-models">Back to exam models</Link></main>;
 const items=model[group];
 const objective=[...model.mcq.map(q=>({id:`mcq-${q.number}`,answer:q.answer})),...model.trueFalse.map(q=>({id:`trueFalse-${q.number}`,answer:String(q.answer)}))];
 const correct=objective.filter(q=>answers[q.id]===q.answer).length;
 const answered=objective.filter(q=>answers[q.id]!==undefined).length+model.shortAnswer.filter(q=>(answers[`shortAnswer-${q.number}`]||'').trim()).length;
 const total=objective.length+model.shortAnswer.length;
 const pdf=`/documents/mixed-final-exam-model-${modelId.toLowerCase()}.pdf`;
 return <main className="exam-test-page">
  <header className="panel exam-test-heading"><div><span className="eyebrow">MIXED TEST · CHAPTERS 8–14</span><h1>Final exam · Model {modelId.toUpperCase()}</h1><p>Answer the questions, then submit to see your objective score and the answer explanations.</p></div><div className="exam-test-heading-actions"><a className="resource-link" href={pdf} download><Download size={16}/> Download PDF</a><Link className="resource-link" to="/exam-models"><ArrowLeft size={15}/> All models</Link></div></header>
  <section className="panel exam-test-status"><div><b>{answered} / {total}</b><span>questions answered</span></div>{submitted?<div className="exam-test-score"><b>{correct} / {objective.length}</b><span>objective score</span></div>:<button className="primary" type="button" disabled={answered<total} onClick={()=>setSubmitted(true)}>Submit test</button>}{submitted&&<button className="exam-test-reset" type="button" onClick={()=>{setAnswers({});setSubmitted(false);setGroup('mcq')}}><RotateCcw size={15}/> Retake</button>}</section>
  <nav className="tabs ml-bank-tabs exam-test-tabs">{groups.map(([key,label,count])=><button key={key} type="button" className={group===key?'active':''} onClick={()=>setGroup(key)}>{label} · {count}</button>)}</nav>
  <div className="ml-bank-list">{items.map(item=>{
   const key=`${group}-${item.number}`,choice=answers[key],options=group==='mcq'?Object.entries(item.options):group==='trueFalse'?[['true','True'],['false','False']]:[];
   const isCorrect=group==='mcq'?choice===item.answer:choice===String(item.answer);
   return <article className="panel ml-bank-question exam-test-question" key={key}>
    <div className="eyebrow">QUESTION {String(item.number).padStart(2,'0')} · {group==='mcq'?'MULTIPLE CHOICE':group==='trueFalse'?'TRUE / FALSE':'WRITTEN QUESTION'}</div><h3>{item.question}</h3>
    {options.length>0&&<div className="nb-quiz-options">{options.map(([value,label])=><button key={value} type="button" className={choice===value?'chosen':''} disabled={submitted} onClick={()=>setAnswers(prev=>({...prev,[key]:value}))}><b>{group==='mcq'?value.toUpperCase():label}</b>{group==='mcq'?label:''}</button>)}</div>}
    {group==='shortAnswer'&&<textarea className="exam-test-answer" value={choice||''} disabled={submitted} onChange={event=>setAnswers(prev=>({...prev,[key]:event.target.value}))} placeholder="Write your answer here…"/>}
    {submitted&&<div className={'nb-quiz-feedback '+(group==='shortAnswer'?'correct':isCorrect?'correct':'incorrect')}><b>{group==='shortAnswer'?'Suggested answer':isCorrect?'Correct':'Review your answer'}</b>{group==='mcq'?<p><b>Correct answer:</b> {item.answer}. {item.options[item.answer]}</p>:group==='trueFalse'?<p><b>Correct answer:</b> {item.answer?'True':'False'}</p>:null}<p>{group==='shortAnswer'?item.answer:item.explanation}</p></div>}
   </article>
  })}</div>
  {!submitted&&<section className="panel exam-test-submit"><p>Submit becomes available after you answer all {total} questions. Written answers are shown for review after submission.</p><button type="button" className="primary" disabled={answered<total} onClick={()=>setSubmitted(true)}>Submit test</button></section>}
 </main>
}

function EssayModelScreen({model,modelId}){
 const [answers,setAnswers]=React.useState({}),[submitted,setSubmitted]=React.useState(false);
 const answered=model.questions.filter(question=>(answers[question.number]||'').trim()).length;
 const pdf=`/documents/cecs416-detailed-essay-model-${modelId.slice(1)}.pdf`;
 return <main className="exam-test-page">
  <header className="panel exam-test-heading"><div><span className="eyebrow">DETAILED WRITTEN EXAM · CHAPTERS 8–14</span><h1>Essay Model {modelId.slice(1)}</h1><p>Answer each part and show your calculation steps. Compare your work with the worked solutions after submitting.</p></div><div className="exam-test-heading-actions"><a className="resource-link" href={pdf} download><Download size={16}/> Download PDF</a><Link className="resource-link" to="/exam-models"><ArrowLeft size={15}/> All models</Link></div></header>
  <section className="panel exam-test-status"><div><b>{answered} / {model.questions.length}</b><span>questions answered</span></div><div><b>{model.questions.reduce((sum,q)=>sum+q.marks,0)} marks</b><span>total available</span></div>{submitted?<button className="exam-test-reset" type="button" onClick={()=>{setAnswers({});setSubmitted(false)}}><RotateCcw size={15}/> Retake</button>:null}</section>
  <div className="ml-bank-list essay-test-list">{model.questions.map(question=><article className="panel ml-bank-question essay-test-question" key={question.number}>
   <div className="eyebrow">QUESTION {String(question.number).padStart(2,'0')} · CHAPTER {question.chapter} · {question.marks} MARKS</div><h3>{question.title}</h3><p className="essay-question-prompt">{question.prompt}</p>
   <textarea className="exam-test-answer" value={answers[question.number]||''} disabled={submitted} onChange={event=>setAnswers(current=>({...current,[question.number]:event.target.value}))} placeholder="Write your answer and show your working…"/>
   {submitted&&<div className="nb-quiz-feedback correct"><b>Worked solution</b><p>{question.solution}</p></div>}
  </article>)}</div>
  {!submitted&&<section className="panel exam-test-submit"><p>After submitting, compare each response with its worked solution. Written responses are reviewed by you, not auto-scored.</p><button type="button" className="primary" disabled={answered<model.questions.length} onClick={()=>setSubmitted(true)}>Submit and show solutions</button></section>}
 </main>
}
