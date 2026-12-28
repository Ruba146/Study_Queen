import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowRight, Download, FileText} from 'lucide-react';
import bank8 from '../data/machineLearningChapter8TestBank.json';
import bank9 from '../data/machineLearningChapter9TestBank.json';
import bank10 from '../data/machineLearningChapter10TestBank.json';
import bank11 from '../data/machineLearningChapter11TestBank.json';
import bank12 from '../data/machineLearningChapter12TestBank.json';
import bank13 from '../data/machineLearningChapter13TestBank.json';
import bank14 from '../data/machineLearningChapter14TestBank.json';

const groups=[['mcq','Multiple choice · 30'],['trueFalse','True / false · 20'],['shortAnswer','Short answer · 50']];

function Question({item,index,kind}){
 const [choice,setChoice]=React.useState(''),[checked,setChecked]=React.useState(false),[show,setShow]=React.useState(false);
 React.useEffect(()=>{setChoice('');setChecked(false);setShow(false)},[item.number,kind]);
 const options=kind==='mcq'?Object.entries(item.options):kind==='trueFalse'?[['true','True'],['false','False']]:[];
 const correct=kind==='mcq'?choice===item.answer:choice===(item.answer?'true':'false');
 return <article className="panel ml-bank-question"><div className="eyebrow">QUESTION {String(item.number).padStart(2,'0')} · {kind==='mcq'?'MULTIPLE CHOICE':kind==='trueFalse'?'TRUE / FALSE':'SHORT ANSWER'}</div><h3>{item.question}</h3>
  {options.length>0&&<div className="nb-quiz-options">{options.map(([key,label])=><button type="button" key={key} className={choice===key?'chosen':''} disabled={checked} onClick={()=>setChoice(key)}><b>{kind==='mcq'?key.toUpperCase():label}</b>{kind==='mcq'?label:''}</button>)}</div>}
  <div className="nb-quiz-actions">{kind==='shortAnswer'?<button type="button" className="primary" onClick={()=>setShow(v=>!v)}>{show?'Hide model answer':'Show model answer'}</button>:<button type="button" className="primary" disabled={!choice||checked} onClick={()=>setChecked(true)}>Check answer</button>}{checked&&<button type="button" onClick={()=>{setChoice('');setChecked(false)}}>Try again</button>}</div>
  {checked&&<div className={'nb-quiz-feedback '+(correct?'correct':'incorrect')}><b>{correct?'Correct':'Review this answer'}</b><p><b>Answer:</b> {kind==='mcq'?`${item.answer}. ${item.options[item.answer]}`:item.answer?'True':'False'}</p><p>{item.explanation}</p></div>}
  {show&&<div className="nb-quiz-feedback correct"><b>Model answer</b><p>{item.answer}</p></div>}
 </article>
}

export function MachineLearningChapter8Bank({test=false}){
 const {chapterId}=useParams(); const [group,setGroup]=React.useState('mcq');
 if(!['8','9','10','11','12','13','14'].includes(chapterId))return <main className="panel"><h1>Question bank unavailable</h1><Link to="/machine-learning">Back to Machine Learning</Link></main>;
 const bank=chapterId==='8'?bank8:chapterId==='9'?bank9:chapterId==='10'?bank10:chapterId==='11'?bank11:chapterId==='12'?bank12:chapterId==='13'?bank13:bank14,title=chapterId==='8'?'Probability and Naïve Bayes':chapterId==='9'?'Decision and Regression Trees':chapterId==='10'?'Ensembles and Forests':chapterId==='11'?'Evaluation and Model Selection':chapterId==='12'?'Neural Networks':chapterId==='13'?'Clustering':'Ethics and Impact of AI',items=bank[group]||[];
 return <main className="ml-practice-page ml-bank-page"><header className="panel ml-practice-heading"><span className="eyebrow">MACHINE LEARNING · LECTURE {chapterId} · {test?'FULL TEST':'QUESTION BANK'}</span><h1>{title} · {test?'Full test':'Question bank'}</h1><p>100 questions from the Chapter {chapterId} test bank: 30 multiple choice, 20 true/false, and 50 short-answer, explanation, and calculation questions. Check each answer to see its explanation.</p><div className="ml-bank-downloads"><a className="resource-link" href={`/documents/chapter-${chapterId}-test-bank.pdf`} download><Download size={16}/> Download Chapter {chapterId} test bank PDF</a><a className="resource-link" href={`/documents/chapter-${chapterId}-detailed-explanation-english-arabic.pdf`} download><Download size={16}/> Download detailed explanation PDF</a><Link className="resource-link" to={`/machine-learning/${chapterId}`}><ArrowRight size={15}/> Back to Chapter {chapterId}</Link></div></header>
 <nav className="tabs ml-bank-tabs" aria-label="Question types">{groups.map(([key,label])=><button key={key} type="button" className={group===key?'active':''} onClick={()=>setGroup(key)}>{label}</button>)}</nav>
 <div className="ml-bank-list">{items.map((item,index)=><Question key={`${group}-${item.number}`} item={item} index={index} kind={group}/>)}</div>
 </main>
}
