import React from 'react';
import {Link,useParams,useNavigate} from 'react-router-dom';
import {ArrowRight,BookOpen,CheckCircle2,FileText,Layers,Play,Sparkles,Target,ClipboardList} from 'lucide-react';
import {courses} from '../data/courses';
import {getChapterSections,getChapterTopics,getTopicSlidePages,chapterPageCounts,chapterExamples} from '../data/chapters56';
import {Chapter56Diagram} from '../diagrams/Chapters56';
import {PdfViewer} from '../components/PdfViewer';
import {useProgress} from '../Progress';

const url=(chapter,lesson)=>`/chapter/${chapter}/lesson/${lesson}`;
const chapterUrl=chapter=>`/chapter/${chapter}`;

function ChapterHeader({chapter}){
 const c=courses[String(chapter)];
 const flow=chapter===5?['Parse tree','Attributes','Translation']:['Syntax tree','Intermediate code','Target code'];
 return <section className="hero chapter-hero"><div className="chapter-badge"><small>CH</small>{chapter}</div><div className="hero-text"><small>Compiler Design</small><h1>Chapter {chapter}: {c.title}</h1></div><div className="flow">{flow.map((label,i)=><React.Fragment key={label}>{i>0&&<ArrowRight size={17}/>}<span>{label}</span></React.Fragment>)}</div></section>;
}

function ChapterProgress({chapter,count}){
 const p=useProgress(),done=chapter===4?p.done.length:(p.completedByChapter?.[chapter]||[]).length,pct=Math.round(done/count*100);
 return <section className="panel progress-card"><h3>Chapter progress</h3><div className="ring" style={{'--pct':pct+'%'}}><b>{pct}%</b></div><div className="stat-line"><span>Lessons</span><b>{done} / {count}</b></div><div className="stat-line"><span>Topics</span><b>{getChapterTopics(chapter).length}</b></div></section>;
}

function ChapterControls({chapter,sections}){
 const navigate=useNavigate();
 return <div className="chapter-controls"><label>Chapter <select aria-label="Chapter" value={chapter} onChange={e=>navigate(chapterUrl(e.target.value))}><option value="4">4 · Syntax Analysis</option><option value="5">5 · Syntax-Directed Translation</option><option value="6">6 · Intermediate Code Generation</option></select></label><label>Lesson <select aria-label="Open lesson" defaultValue="" onChange={e=>{if(e.target.value)navigate(url(chapter,e.target.value))}}><option value="">Choose a lesson</option>{sections.map((s,i)=><option key={s.id} value={i+1}>{s.id} · {s.title}</option>)}</select></label></div>;
}

function ChapterOverview({chapter,sections}){
 const topics=getChapterTopics(chapter),first=topics[0],firstSection=sections[0],quizCount=topics.length*3;
 const objectives=chapter===5?['Explain inherited and synthesized attributes','Evaluate syntax-directed definitions','Use dependency graphs and evaluation orders','Compare S-attributed and L-attributed definitions','Understand translation schemes']:['Build syntax trees and expression DAGs','Generate three-address code','Represent quadruples, triples, and SSA','Understand types and declarations','Translate Boolean and control-flow statements'];
 return <>
  <div className="stat-grid">{[[BookOpen,sections.length,'Lessons'],[Sparkles,quizCount,'Quiz questions'],[Layers,topics.length,'Topics'],[FileText,chapterPageCounts[chapter],'Lecture slides']].map(([Icon,n,label])=><div className="panel stat-tile" key={label}><span><Icon size={20}/></span><div><b>{n}</b><small>{label}</small></div></div>)}</div>
  <div className="dashboard-tools"><section className="panel objectives"><h3><Target size={17}/> Learning objectives</h3><div>{objectives.map(o=><p key={o}><CheckCircle2 size={15}/> {o}</p>)}</div></section><section className="panel quick-actions"><h3><ClipboardList size={17}/> Quick actions</h3><div className="actions"><Link className="primary" to={url(chapter,1)}><Play size={14}/> Start studying</Link><Link to={`/documents/${chapter}`}><FileText size={14}/> Original PDF</Link><Link to="/courses">Choose chapter</Link></div></section></div>
  <ChapterControls chapter={chapter} sections={sections}/>
  <div className="dashboard-grid"><section className="panel lesson-list"><h3>Chapter contents <small>{sections.length} lessons</small></h3>{sections.map((s,i)=><Link key={s.id} className={'lesson-row '+(i===0?'selected':'')} to={url(chapter,i+1)}><span className="num">{i+1}</span><b>{s.title}</b></Link>)}<Link className="resource-link" to={`/documents/${chapter}`}><FileText size={15}/> Original PDF</Link></section>
   <div className="center-stack"><section className="panel preview"><div className="eyebrow">CURRENT LESSON · 1 / {sections.length}</div><h2>{firstSection.title}</h2><p>{firstSection.title} · {first?.topic[0]}</p><div className="preview-visual course56-preview-visual"><Chapter56Diagram chapter={chapter} topic={first.topic}/></div><div className="actions"><Link className="primary" to={url(chapter,1)}><Play size={15}/> Continue lesson</Link></div></section><section className="panel quiz-preview"><div className="eyebrow">PRACTICE · 3 QUESTIONS PER TOPIC</div><h3>{first.topic[0]}</h3><p>Review the concept, then answer questions based on this lecture topic.</p><Link className="primary" to={url(chapter,1)}>Open practice <ArrowRight size={14}/></Link></section></div>
   <div className="center-stack"><ChapterProgress chapter={chapter} count={sections.length}/><section className="panel continue"><div className="eyebrow">CONTINUE LEARNING</div><h3>{firstSection.title}</h3><div className="bar"><i style={{width:'0%'}}/></div><Link className="primary" to={url(chapter,1)}>Continue <ArrowRight size={15}/></Link></section><section className="panel"><h3>Chapter resources</h3><Link className="resource-link" to={`/documents/${chapter}`}><FileText size={15}/> Original PDF</Link><Link className="resource-link" to="/courses">All chapters</Link></section></div>
  </div>
 </>;
}

function Course56Quiz({chapter,topic}){
 const p=useProgress();
 const all=getChapterTopics(chapter),at=all.findIndex(x=>x.topic[0]===topic[0]),entry=all[at],example=chapterExamples[chapter][topic[0]],other=all.filter(x=>x.topic[0]!==topic[0]);
 const pick=(list,n)=>{const unique=[...new Map(list.map(x=>[typeof x==='string'?x:x.topic[0],x])).values()];return Array.from({length:Math.min(3,unique.length)},(_,i)=>unique[(Math.max(0,n)+i)%unique.length]).filter(Boolean)};
 const short=s=>{const v=s.split(/[.;]/)[0];return v.length>105?v.slice(0,102)+'…':v};
 const firstStep=example.steps[0],otherSteps=other.map(x=>chapterExamples[chapter][x.topic[0]]?.steps?.[0]).filter(x=>x&&x!==firstStep);
 const qs=[{q:`Which topic is described by this idea? “${short(topic[2])}”`,a:topic[0],options:[topic[0],...pick(other,at).map(x=>x.topic[0])],why:`This is the lecture idea for ${topic[0]}.`},{q:`Which statement best explains ${topic[0]}?`,a:short(topic[2]),options:[short(topic[2]),...pick(other,at+4).map(x=>short(x.topic[2]))],why:'Compare the definition with the neighboring compiler concepts.'},{q:`In “${example.title}”, which step happens first?`,a:firstStep,options:[firstStep,...pick(otherSteps,at).filter(x=>x!==firstStep)],why:`The example begins with: ${firstStep}`}];
 const [answers,setAnswers]=React.useState({}),[checked,setChecked]=React.useState(false);React.useEffect(()=>{setAnswers({});setChecked(false)},[topic[0]]);const score=qs.filter((q,i)=>answers[i]===q.a).length;
 function checkAnswers(){if(checked||Object.keys(answers).length!==qs.length)return;p.update(s=>({...s,scores:[...s.scores,{chapter,topic:topic[0],score,total:qs.length,date:new Date().toISOString()}]}));setChecked(true)}
 return <section className="topic-quiz"><header className="topic-quiz-header"><div><span className="eyebrow">CHAPTER {chapter} · TOPIC QUIZ · 3 QUESTIONS</span><h3>{topic[0]}</h3><p>Recall the concept, distinguish it from related ideas, and work through its example.</p></div><span className="topic-quiz-count">{Object.keys(answers).length} / 3 answered</span></header><div className="topic-question-list">{qs.map((q,i)=><article className="topic-quiz-item" key={i}><div className="topic-question-title"><span>{i+1}</span><h4>{q.q}</h4></div><div className="topic-question-options">{q.options.map((option,j)=><button key={j} className={answers[i]===option?'chosen':''} disabled={checked} onClick={()=>{setAnswers(s=>({...s,[i]:option}));setChecked(false)}}><b>{String.fromCharCode(65+j)}</b><span>{option}</span></button>)}</div>{checked&&<div className={'topic-answer-feedback '+(answers[i]===q.a?'correct':'incorrect')}><b>{answers[i]===q.a?'Correct':'Review this one'}</b><span>{q.why}</span></div>}</article>)}</div><div className="topic-quiz-footer"><button className="primary" disabled={Object.keys(answers).length!==3||checked} onClick={checkAnswers}>{checked?'Quiz saved':'Check all answers'}</button>{checked&&<strong>{score} / 3 correct · saved to your progress</strong>}{checked&&<button onClick={()=>{setAnswers({});setChecked(false)}}>Try again</button>}</div></section>;
}

function TopicExample({chapter,topic,range}){const example=chapterExamples[chapter][topic[0]];return <section className="course56-example"><div className="eyebrow">WORKED EXAMPLE · SLIDES {range?.[0]}–{range?.[1]}</div><h2>{example.title}</h2><p>{example.en}</p><p className="arabic" dir="rtl">{example.ar}</p><ol>{example.steps.map((step,i)=><li key={i}><span>{i+1}</span><code>{step}</code></li>)}</ol></section>}

function TopicLecture({chapter,range}){const pages=getTopicSlidePages(chapter,range);const [open,setOpen]=React.useState(false),[pdf,setPdf]=React.useState(false),[page,setPage]=React.useState(range?.[0]||1);return <section className="course56-source"><button className="course56-disclosure" onClick={()=>setOpen(v=>!v)}><span><FileText size={16}/> Original lecture content · pages {range?.[0]}–{range?.[1]}</span><span>{open?'−':'+'}</span></button>{open&&<div className="course56-slide-text">{pages.map((text,i)=><article key={i}><span>SLIDE {range[0]+i}</span><p>{text}</p></article>)}</div>}<button className="course56-disclosure pdf-link" onClick={()=>setPdf(v=>!v)}><span><BookOpen size={16}/> {pdf?'Hide':'View'} original PDF pages</span><span>{pdf?'−':'+'}</span></button>{pdf&&<><div className="slide-strip">{Array.from({length:(range?.[1]||1)-(range?.[0]||1)+1},(_,i)=>(range?.[0]||1)+i).map(n=><button key={n} className={page===n?'chosen':''} onClick={()=>setPage(n)}>{n}</button>)}</div><PdfViewer key={chapter+'-'+page} chapter={chapter} initial={page} range={range}/></>}</section>}

function ChapterLesson({chapter,lessonId,sections}){
 const p=useProgress(),lessonIndex=Math.min(Math.max(0,Number(lessonId)-1),sections.length-1),section=sections[lessonIndex],topics=getChapterTopics(chapter).filter(x=>x.section.id===section.id),[topicIndex,setTopicIndex]=React.useState(0),[tab,setTab]=React.useState('Lesson'),done=chapter===4?p.done.includes(lessonIndex+1):(p.completedByChapter?.[chapter]||[]).includes(lessonIndex+1);
 React.useEffect(()=>{setTopicIndex(0);setTab('Lesson');window.scrollTo(0,0)},[chapter,lessonId]);
 React.useEffect(()=>{if(chapter!==4)p.update(s=>({...s,currentChapter:chapter,lastByChapter:{...s.lastByChapter,[chapter]:lessonIndex+1}}))},[chapter,lessonIndex]);
 function markDone(){if(chapter===4)p.update(s=>({...s,done:s.done.includes(lessonIndex+1)?s.done:s.done.concat(lessonIndex+1),last:lessonIndex+1}));else p.update(s=>({...s,completedByChapter:{...s.completedByChapter,[chapter]:[...new Set([...(s.completedByChapter?.[chapter]||[]),lessonIndex+1])]},currentChapter:chapter,lastByChapter:{...s.lastByChapter,[chapter]:lessonIndex+1}}))}
 const entry=topics[topicIndex]||topics[0],topic=entry.topic,range=entry.range,prev=lessonIndex>0,next=lessonIndex<sections.length-1;
 return <div className="lesson-layout"><section className="panel lesson-main"><div className="lesson-heading"><div><div className="eyebrow">CHAPTER {chapter} · LESSON {lessonIndex+1} OF {sections.length}</div><h1>{section.title}</h1><div className="arabic">{section.title}</div></div><Link className="back-link" to={chapterUrl(chapter)}>← Chapter</Link></div>
  <div className="tabs">{['Lesson','Examples','Quiz'].map(v=><button key={v} className={tab===v?'active':''} onClick={()=>setTab(v)}>{v}</button>)}</div>
  <div className="topic-tabs">{topics.map((v,i)=><button key={v.topic[0]} className={i===topicIndex?'active':''} onClick={()=>setTopicIndex(i)}>{v.topic[0]}</button>)}</div>
  {tab==='Quiz'?<Course56Quiz key={topic[0]} chapter={chapter} topic={topic}/>:tab==='Examples'?<div className="examples-mode"><TopicExample chapter={chapter} topic={topic} range={range}/><Chapter56Diagram chapter={chapter} topic={topic}/></div>:<><div className="key-concept"><span className="concept-icon"><Sparkles size={19}/></span><div><b>Key Concept · المفهوم الأساسي</b><h3>{topic[0]}</h3><p>{topic[2]}</p><p className="arabic" dir="rtl">{topic[1]}</p></div></div><Chapter56Diagram chapter={chapter} topic={topic}/><TopicLecture chapter={chapter} range={range}/></>}
  <div className="lesson-footer"><button onClick={markDone}>{done?'✓ Lesson completed':'Mark as completed'}</button>{prev&&<Link to={url(chapter,lessonIndex)}>← Previous lesson</Link>}<span/>{next&&<Link className="primary" to={url(chapter,lessonIndex+2)}>Next lesson →</Link>}</div>
 </section><aside className="center-stack"><ChapterProgress chapter={chapter} count={sections.length}/><section className="panel lesson-list"><h3>Chapter contents <small>{sections.length} lessons</small></h3>{sections.map((s,i)=><Link key={s.id} className={'lesson-row '+(i===lessonIndex?'selected':'')} to={url(chapter,i+1)}><span className="num">{i+1}</span><b>{s.title}</b></Link>)}<Link className="resource-link" to={`/documents/${chapter}`}><FileText size={15}/> Original PDF</Link></section></aside></div>;
}

export function CourseChapter(){const {chapterId,lessonId}=useParams(),chapter=Number(chapterId),sections=getChapterSections(chapter);if(!courses[String(chapter)]||chapter===4)return <Link to="/courses">Choose a chapter</Link>;return <div className="course56-page"><ChapterHeader chapter={chapter}/>{lessonId?<ChapterLesson key={chapter+'-'+lessonId} chapter={chapter} lessonId={lessonId} sections={sections}/>:<ChapterOverview chapter={chapter} sections={sections}/>}</div>}
