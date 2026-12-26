import React from 'react';
import {Link,useParams,useNavigate,useSearchParams} from 'react-router-dom';
import {BookOpen,CheckCircle2,Download,FileText,RotateCcw,Target} from 'lucide-react';
import assessment from '../data/assessmentBank.json';
import {courses} from '../data/courses';
import {useProgress} from '../Progress';
import {DiagramFigure} from '../components/DiagramFigure';
import supplemental from '../data/supplementalDiagramBank.json';

const modes=[['mcq','Multiple choice',20],['trueFalse','True / False',20],['written','Written & application',20],['diagram','Diagram practice',10]];
const pdfs=[['/documents/study-queen-question-bank.pdf','Question bank PDF'],['/documents/study-queen-diagram-practice.pdf','Diagram practice PDF'],['/documents/study-queen-drawn-solutions.pdf','Drawn solutions PDF'],['/documents/study-queen-drawing-questions-solved.pdf','Additional drawing solutions PDF']];

export function AssessmentBank(){
 const {chapterId='4'}=useParams(),navigate=useNavigate(),[searchParams]=useSearchParams(),progress=useProgress(),chapter=Number(chapterId),[mode,setMode]=React.useState(modes.some(x=>x[0]===searchParams.get('mode'))?searchParams.get('mode'):'mcq'),[answers,setAnswers]=React.useState({}),[checked,setChecked]=React.useState(false),[drafts,setDrafts]=React.useState({});
 const content=assessment.bank[chapter]||assessment.bank[4],questions=mode==='diagram'?[...assessment.diagram.filter(q=>q.chapter===chapter),...supplemental.questions.filter(q=>q.chapter===chapter)]:content[mode]||[],modeOptions=modes.map(([key,label,count])=>[key,label,key==='diagram'?assessment.diagram.filter(q=>q.chapter===chapter).length+supplemental.questions.filter(q=>q.chapter===chapter).length:count]),answered=Object.keys(answers).length,score=questions.reduce((sum,q,i)=>sum+(mode==='mcq'?answers[i]===q.answer:answers[i]===String(q.answer)),0);
 React.useEffect(()=>{setAnswers({});setChecked(false);setDrafts({})},[chapter,mode]);
 function choose(index,value){if(checked)return;setAnswers(current=>({...current,[index]:value}))}
 function submit(){if(checked||answered!==questions.length)return;setChecked(true);progress.update(s=>({...s,scores:[...s.scores,{chapter,type:mode,score,total:questions.length,date:new Date().toISOString()}]}))}
 function retry(){setAnswers({});setChecked(false)}
 const title=courses[String(chapter)]?.title||courses['4'].title;
 return <main className="assessment-page">
  <header className="assessment-hero"><div><span className="eyebrow">COMPILER CONSTRUCTION · CHAPTER {chapter}</span><h1>Question bank</h1><p>{title} · structured practice built from your supplied question bank and diagram workbook.</p></div><label>Chapter<select aria-label="Question bank chapter" value={chapter} onChange={e=>navigate('/question-bank/'+e.target.value)}>{[4,5,6].map(n=><option key={n} value={n}>Chapter {n} · {courses[String(n)].title}</option>)}</select></label></header>
  <section className="assessment-resources" aria-label="Download practice PDFs">{pdfs.map(([href,label])=><a href={href} target="_blank" rel="noreferrer" key={href}><Download size={15}/>{label}</a>)}</section>
  <nav className="assessment-modes" aria-label="Question type">{modeOptions.map(([key,label,count])=><button key={key} className={mode===key?'active':''} onClick={()=>setMode(key)}>{label}<span>{count} questions</span></button>)}</nav>
  {mode==='written'||mode==='diagram'?<section className="assessment-prompt-list">{questions.map((q,i)=><article className="assessment-prompt" key={q.number}><div className="assessment-prompt-heading"><span>{q.number}</span><div><small>{mode==='diagram'?'DRAW · COMPLETE · TRACE':'WRITTEN & APPLICATION'}</small><h2>{q.q||q.prompt}</h2></div></div>{mode==='diagram'&&q.hint&&<p className="assessment-hint"><b>Hint:</b> {q.hint}</p>}<label className="assessment-response">Your working<textarea value={drafts[i]||''} onChange={e=>setDrafts(v=>({...v,[i]:e.target.value}))} placeholder={mode==='diagram'?'Describe your drawing and show the required steps here.':'Draft your answer and show the steps requested.'}/></label><details className="assessment-answer"><summary>{mode==='diagram'?'Show drawn model solution':'Show marking guide'}</summary>{mode==='diagram'?<DiagramFigure chapter={chapter} number={q.number}/>:<p>{q.guide}</p>}</details></article>)}</section>:<>
   <header className="assessment-quiz-summary"><div><span className="eyebrow">CHAPTER {chapter} · {mode==='mcq'?'MULTIPLE CHOICE':'TRUE / FALSE'}</span><h2>{modes.find(x=>x[0]===mode)?.[1]} · 20 questions</h2><p>Answer the complete set, then check it against the answer key.</p></div><span className="assessment-answered">{answered} / {questions.length} answered</span></header>
   <div className="assessment-questions">{questions.map((q,i)=>{const options=mode==='mcq'?q.options:['True','False'],correct=mode==='mcq'?q.answer:String(q.answer),right=answers[i]===correct,answerText=mode==='mcq'?`${correct} · ${q.options[correct.charCodeAt(0)-65]}`:correct;return <article className="assessment-question" key={i}><div className="assessment-prompt-heading"><span>{i+1}</span><h3>{q.q}</h3></div><div className="assessment-options">{options.map((option,j)=>{const key=mode==='mcq'?String.fromCharCode(65+j):option;return <button type="button" key={key} aria-pressed={answers[i]===key} disabled={checked} className={answers[i]===key?'chosen':''} onClick={()=>choose(i,key)}>{mode==='mcq'&&<b>{key}</b>}{option}</button>})}</div>{checked&&<div className={'assessment-feedback '+(right?'correct':'incorrect')}><CheckCircle2 size={16}/><span><b>{right?'Correct':'Answer key'}</b> · {answerText}</span></div>}</article>})}</div>
   <footer className="assessment-submit"><span>{checked?`${score} / ${questions.length} correct`:answered===questions.length?'All questions answered':'Answer every question to check the set.'}</span>{checked?<button onClick={retry}><RotateCcw size={15}/> Try again</button>:<button className="primary" disabled={answered!==questions.length} onClick={submit}>Check answers</button>}</footer>
  </>}
  <aside className="assessment-note"><Target size={17}/><p>For essay and diagram tasks, compare your steps with the marking guide only after attempting the question. The separate drawn-solutions PDF includes completed visual examples.</p></aside>
  <Link className="assessment-back" to={`/chapter/${chapter}`}><BookOpen size={15}/> Back to Chapter {chapter}</Link>
 </main>
}
