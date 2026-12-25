import React from 'react';
import {Link,useParams} from 'react-router-dom';
import {bank} from '../data/questions';
import {extra} from '../data/extraQuestions';
import {matching} from '../data/matching';
import {practical,truthReasons} from '../data/practice';
import {lessons} from '../data/lessons';
import {miniQuestions} from '../data/miniQuestions';
import {examples} from '../data/examples';
import {courses} from '../data/courses';
import {useProgress} from '../Progress';
const statements=[
 ['A parser receives tokens from the lexical analyzer.',true],
 ['ε denotes a nonempty token.',false],
 ['The yield is the leaves read from left to right.',true],
 ['An ambiguous grammar has exactly one parse tree for every sentence.',false],
 ['Left factoring extracts a common prefix.',true],
 ['FOLLOW can contain ε.',false],
 ['A shift moves the next input token onto the stack.',true],
 ['The dot in an LR item is always an input token.',false],
 ['An else can be associated with the nearest unmatched if.',true]
];
const blanks=[
 ['The parser receives tokens from the lexical _____.','analyzer',['analyser']],
 ['The empty string is written _____.','ε',['epsilon','ɛ']],
 ['The root is the _____ symbol.','start',[]],
 ['Multiplication usually has higher _____ than addition.','precedence',[]],
 ['The common beginning of alternatives is a _____.','prefix',[]],
 ['The end-of-input marker is _____.','$',['dollar']],
 ['Moving a token onto the stack is called _____.','shift',['shifting']],
 ['LR(1) uses one _____ token.','lookahead',[]],
 ['Left associativity favors _____ at equal precedence.','reduction',['reduce']]
];
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const normalize=s=>String(s??'').trim().toLowerCase().replace(/\s+/g,' ');
function isCorrect(q,a){return [q.a,...(q.aliases||[])].some(v=>normalize(v)===normalize(a))}
export function getQuestions(id){
 const ids=id?[id-1]:bank.map((_,i)=>i);
 return ids.flatMap(i=>{
  if(!bank[i])return [];
  const [q,a,b,c,why]=bank[i][0], [bq,ba,aliases]=blanks[i];
  const p=practical[i];
  return [
   {type:'Multiple choice',q,a,options:shuffle([a,b,c,extra[i][0][2]]),why},
   {type:'True / False',q:statements[i][0],a:statements[i][1]?'True':'False',options:['True','False'],why:truthReasons[i]},
   {type:'Fill in the blank',q:bq,a:ba,aliases,why:'The missing term is '+ba+'.'},
   ...extra[i].map(([q,a,b,c,d,why])=>({type:'Multiple choice',q,a,options:shuffle([a,b,c,d]),why})),
   {type:'Practical question',q:p[0],a:p[1],options:shuffle(p.slice(1,4)),why:p[4]},
   {type:'Multiple choice',q:bank[i][1][0],a:bank[i][1][1],options:shuffle([bank[i][1][1],bank[i][1][2],bank[i][1][3],extra[i][1][2]]),why:bank[i][1][4]},
   {type:'Matching',q:'Match each term to its meaning.',pairs:matching[i],options:shuffle(matching[i].map(x=>x[1])),a:JSON.stringify(matching[i].map(x=>x[1])),why:matching[i].map(x=>x.join(' — ')).join('; ')}
  ];
 });
}
export function MiniQuiz({lesson,topic}){
 const [selected,setSelected]=React.useState(''),[checked,setChecked]=React.useState(false);
 const data=miniQuestions[topic?.[0]]||miniQuestions[lesson.title]||miniQuestions['The Role of the Parser'];
 const [q,a,b,c,d,why]=data;
 React.useEffect(()=>{setSelected('');setChecked(false)},[topic?.[0],lesson.id]);
 return <section className="panel quiz-preview"><div className="eyebrow">MINI QUIZ · {topic?.[0]||lesson.title}</div><h3>{q}</h3><div className="mini-options">{[a,b,c,d].map((v,i)=><button key={v} className={selected===v?'chosen':''} onClick={()=>{setSelected(v);setChecked(false)}}>{String.fromCharCode(65+i)} · {v}</button>)}</div><div className="actions"><button className="primary" disabled={!selected} onClick={()=>setChecked(true)}>Check answer</button><Link to={'/chapter/4/quiz/'+lesson.id}>Open lesson quiz →</Link></div>{checked&&<p role="status" className="quiz-feedback">{selected===a?'Correct':'Incorrect'} · {why}</p>}</section>
}
const allTopicNames=courses['4'].sections.flatMap(s=>s.topics.map(t=>t[0]));
function rotateOptions(answer,others,offset){const values=[answer,...[...new Set(others.filter(v=>v&&v!==answer))].slice(0,3)];while(values.length<4)values.push('None of these');return values.map((_,i)=>values[(i+offset)%4])}
function getTopicQuestions(topic){const [prompt,answer,b,c,why]=miniQuestions[topic[0]]||miniQuestions['The Role of the Parser'];const idx=allTopicNames.indexOf(topic[0]),example=examples[topic[0]],otherTopics=allTopicNames.filter(n=>n!==topic[0]);const distractorNames=Array.from({length:3},(_,i)=>otherTopics[(Math.max(idx,0)+i*5)%otherTopics.length]);const concept={q:`Which topic matches this idea: “${topic[2]}”`,a:topic[0],options:rotateOptions(topic[0],distractorNames,(idx+1)%4),why:`This description identifies ${topic[0]}.`};const first=example?.steps?.[0]||topic[2],otherSteps=otherTopics.map(n=>examples[n]?.steps?.[0]).filter(Boolean);const worked={q:`In the worked example “${example?.title||topic[0]}”, what is the first step?`,a:first,options:rotateOptions(first,otherSteps,(idx+2)%4),why:`The example begins with: ${first}`};return [{q:prompt,a:answer,options:rotateOptions(answer,[b,c,examples[topic[0]]?.steps?.[0]],idx%4),why},concept,worked]}
export function TopicQuiz({topic}){const questions=React.useMemo(()=>getTopicQuestions(topic),[topic]);const [answers,setAnswers]=React.useState({}),[checked,setChecked]=React.useState(false);React.useEffect(()=>{setAnswers({});setChecked(false)},[topic?.[0]]);const score=questions.filter((q,i)=>answers[i]===q.a).length;return <section className="topic-quiz"><header className="topic-quiz-header"><div><span className="eyebrow">TOPIC PRACTICE · 3 QUESTIONS</span><h3>{topic[0]}</h3><p>Answer all three, then check your understanding.</p></div><span className="topic-quiz-count">{Object.keys(answers).length} / 3 answered</span></header><div className="topic-question-list">{questions.map((q,i)=><article className="topic-quiz-item" key={i}><div className="topic-question-title"><span>{i+1}</span><h4>{q.q}</h4></div><div className="topic-question-options">{q.options.map((option,j)=><button key={j} className={answers[i]===option?'chosen':''} onClick={()=>{setAnswers(v=>({...v,[i]:option}));setChecked(false)}}><b>{String.fromCharCode(65+j)}</b><span>{option}</span></button>)}</div>{checked&&<div className={'topic-answer-feedback '+(answers[i]===q.a?'correct':'incorrect')}><b>{answers[i]===q.a?'Correct':'Review this one'}</b><span>{q.why}</span></div>}</article>)}</div><div className="topic-quiz-footer"><button className="primary" disabled={Object.keys(answers).length!==3} onClick={()=>setChecked(true)}>Check all answers</button>{checked&&<strong>{score} / 3 correct</strong>}{checked&&<button onClick={()=>{setAnswers({});setChecked(false)}}>Try again</button>}</div></section>}
export function QuizPreview({lesson}){
 const [selected,setSelected]=React.useState('');
 const [q,a,b,c]=bank[lesson.id-1][0],d=extra[lesson.id-1][0][2];
 return <section className="panel quiz-preview"><div className="eyebrow">QUIZ PREVIEW</div><h3>{q}</h3><div className="mini-options">{[a,b,c,d].map((v,i)=><button key={v} className={selected===v?'chosen':''} onClick={()=>setSelected(v)}>{String.fromCharCode(65+i)} · {v}</button>)}</div><Link className="primary" to={'/chapter/4/quiz/'+lesson.id}>Start quiz →</Link></section>
}
function displayAnswer(q,a){if(!a)return '—';if(q.type==='Matching'){try{return JSON.parse(a).join(' · ')}catch{return a}}return a}export function Quiz(){
 const {id}=useParams(),p=useProgress(),[qs,setQs]=React.useState(()=>getQuestions(Number(id))),[index,setIndex]=React.useState(0),[answers,setAnswers]=React.useState({}),[finished,setFinished]=React.useState(false),[input,setInput]=React.useState(''),[review,setReview]=React.useState(false),[matches,setMatches]=React.useState({});
 React.useEffect(()=>{setQs(getQuestions(Number(id)));setIndex(0);setAnswers({});setFinished(false);setInput('');setMatches({});setReview(false)},[id]);
 const q=qs[index],score=qs.filter((x,i)=>isCorrect(x,answers[i])).length;
 function answer(a){setAnswers(s=>({...s,[index]:a}))}
 function move(i){setIndex(i);setInput(answers[i]||'');setMatches(answers[i]?JSON.parse(qs[i].type==='Matching'?answers[i]:'{}'):{})}
 function next(){if(index<qs.length-1)move(index+1);else{setFinished(true);p.update(s=>({scores:[...s.scores,{lesson:Number(id)||0,score,total:qs.length}]}))}}
 function reset(){setQs(getQuestions(Number(id)));setIndex(0);setAnswers({});setFinished(false);setInput('');setMatches({});setReview(false)}
 if(!q)return <Link to="/chapter/4">Back to chapter</Link>;
 return <section className="panel quiz-page"><div className="eyebrow">CHAPTER 4 · QUIZ</div><h1>{id?lessons[Number(id)-1]?.title:'Full chapter test'}</h1>{finished?<><div className="result-score"><b>{Math.round(score/qs.length*100)}%</b><span>{score} correct · {qs.length-score} incorrect</span></div><div className="actions"><button onClick={()=>setReview(!review)}>{review?'Hide review':'Review mistakes'}</button><button className="primary" onClick={reset}>Retake quiz</button><Link to="/chapter/4">Chapter dashboard</Link></div>{review&&(score===qs.length?<p>All answers were correct.</p>:qs.map((x,i)=>!isCorrect(x,answers[i])&&<div className="explanation" key={i}><b>{i+1}. {x.q}</b><p>Your answer: {displayAnswer(x,answers[i])}</p><p>Correct: {displayAnswer(x,x.a)} · {x.why}</p></div>))}</>:<><p>Question {index+1} of {qs.length} · {q.type}</p><div className="bar"><i style={{width:(index+1)/qs.length*100+'%'}}/></div><h2>{q.q}</h2>{q.type==='Matching'?<div className="matching-form">{q.pairs.map(([term],i)=><label key={term}>{term}<select disabled={index in answers} value={matches[i]||''} onChange={e=>setMatches(s=>({...s,[i]:e.target.value}))}><option value="">Choose a meaning</option>{q.options.map(v=><option key={v}>{v}</option>)}</select></label>)}<button className="primary" disabled={index in answers||q.pairs.some((_,i)=>!matches[i])} onClick={()=>answer(JSON.stringify(q.pairs.map((_,i)=>matches[i])))}>Check matches</button></div>:q.type==='Fill in the blank'?<form className="answer-form" onSubmit={e=>{e.preventDefault();if(input.trim())answer(input.trim())}}><label htmlFor="quiz-answer">Your answer</label><input id="quiz-answer" placeholder="Type your answer here" value={input} onChange={e=>setInput(e.target.value)} disabled={index in answers}/><button className="primary" disabled={!input.trim()||index in answers}>Check</button></form>:<div className="quiz-options">{q.options.map((a,i)=><button key={i} className={answers[index]===a?'chosen':''} disabled={index in answers} onClick={()=>answer(a)}>{String.fromCharCode(65+i)} · {a}</button>)}</div>}{index in answers&&<div className="key-concept" role="status"><div><b>{isCorrect(q,answers[index])?'Correct':'Incorrect'}</b><p>Answer · {displayAnswer(q,q.a)}</p><p>{q.why}</p></div></div>}<div className="actions"><button disabled={!index} onClick={()=>move(index-1)}>← Previous</button><button className="primary" disabled={!(index in answers)} onClick={next}>{index===qs.length-1?'Submit quiz':'Next →'}</button></div></>}</section>
}


