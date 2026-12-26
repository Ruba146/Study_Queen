import React from 'react';
import {Link,useParams,useSearchParams} from 'react-router-dom';
import {Play,FileText,ArrowRight,Bookmark,BookOpen,CheckCircle2,Clock,Layers,NotebookPen,Target,ChartPie,ClipboardList,Sparkles,ChevronDown} from 'lucide-react';
import {lessons} from '../data/lessons';
import {getLessonTopics,topicMap} from '../data/content';
import {notes} from '../data/teaching';
import {topicPages} from '../data/topicPages';
import {examples} from '../data/examples';
import {useProgress} from '../Progress';
import {Flow,Rules,Tree} from '../diagrams/Visual';
import {TopicVisual} from '../diagrams/TopicVisual';
import {QuizPreview,TopicQuiz} from '../components/Quiz';
import {PdfViewer} from '../components/PdfViewer';
const lessonUrl=id=>'/chapter/4/lesson/'+id;
export function LessonList({active,activeTopic=0}){const p=useProgress(),[expanded,setExpanded]=React.useState(active||null);React.useEffect(()=>{if(active)setExpanded(active)},[active]);return <div className="panel lesson-list"><h3>Chapter contents <small>9 lessons</small></h3><div className="lesson-accordion">{lessons.map(l=>{const isOpen=expanded===l.id,topics=getLessonTopics(l);return <section className={'lesson-accordion-item '+(active===l.id?'selected':'')} key={l.id}><button type="button" className="lesson-accordion-trigger" aria-expanded={isOpen} onClick={()=>setExpanded(isOpen?null:l.id)}><span className={'num '+(p.done.includes(l.id)?'done':'')}>{p.done.includes(l.id)?'✓':l.id}</span><b>{l.title}</b><ChevronDown size={15} className={isOpen?'turned':''}/></button>{isOpen&&<div className="lesson-accordion-topics">{topics.map((topic,i)=><Link key={i} className={active===l.id&&activeTopic===i?'selected':''} to={`${lessonUrl(l.id)}?topic=${i}`}><span className="topic-branch"/>{topic[0]}</Link>)}</div>}</section>})}</div><Link className="resource-link" to="/documents/4"><FileText size={15}/> Original PDF</Link></div>}
export function ProgressCard(){const p=useProgress(),pct=Math.round(p.done.length/9*100);return <div className="panel progress-card"><h3>Chapter progress</h3><div className="ring" style={{'--pct':pct+'%'}}><b>{pct}%</b></div><div className="stat-line"><span>Lessons</span><b>{p.done.length} / 9</b></div><div className="stat-line"><span>Quizzes completed</span><b>{p.scores.length}</b></div></div>}
const objectives=['Explain the role of the parser','Read CFG productions and parse trees','Compare top-down and bottom-up parsing','Compute FIRST and FOLLOW','Recognize syntax errors and recovery methods'];
function ChapterControls(){return <div className="chapter-controls"><label>Chapter <select aria-label="Chapter" value="4" onChange={e=>{if(e.target.value!=='4')window.location.href='/chapter/'+e.target.value}}><option value="4">4 · Syntax Analysis</option><option value="5">5 · Syntax-Directed Translation</option><option value="6">6 · Intermediate Code Generation</option></select></label><label>Lesson <select aria-label="Open lesson" defaultValue="" onChange={e=>{if(e.target.value)window.location.href=lessonUrl(e.target.value)}}><option value="">Choose a lesson</option>{lessons.map(l=><option key={l.id} value={l.id}>{l.id} · {l.title}</option>)}</select></label></div>}
export function Chapter(){
 const p=useProgress(),l=lessons.find(x=>x.id===p.last)||lessons[0],topic=getLessonTopics(l)[0],count=lessons.reduce((n,x)=>n+getLessonTopics(x).length,0);
 return <><section className="hero chapter-hero"><div className="chapter-badge"><small>CH</small>4</div><div className="hero-text"><small>Compiler Construction</small><h1>Chapter 4: Syntax Analysis</h1></div><Flow/></section>
 <div className="stat-grid">{[[BookOpen,9,'Lessons'],[Sparkles,lessons.length*8,'Quiz questions'],[Layers,count,'Topics'],[Clock,'9','Lesson units']].map(([Icon,n,label])=><div className="panel stat-tile" key={label}><span><Icon size={20}/></span><div><b>{n}</b><small>{label}</small></div></div>)}</div>
 <div className="dashboard-tools"><section className="panel objectives"><h3><Target size={17}/> Learning objectives</h3><div>{objectives.map(o=><p key={o}><CheckCircle2 size={15}/> {o}</p>)}</div></section><section className="panel quick-actions"><h3><ClipboardList size={17}/> Quick actions</h3><div className="actions"><Link className="primary" to={lessonUrl(l.id)}><Play size={14}/> Start studying</Link><Link to="/chapter/4/summary">Chapter summary</Link><Link to="/chapter/4/quiz">Full test</Link><Link to="/question-bank/4">Question bank & diagram practice</Link></div></section></div>
 <ChapterControls/>
 <div className="dashboard-grid"><LessonList active={l.id}/><div className="center-stack"><section className="panel preview"><div className="eyebrow">CURRENT LESSON · {l.id} / 9</div><h2>{l.title}</h2><div className="arabic">{l.ar}</div><p>Worked grammar and parse-tree example · {topic[0]}</p><div className="preview-visual">{l.id===3?<><div className="preview-rules"><div className="eyebrow">GRAMMAR</div><Rules/></div><div className="visual"><h4>Parse tree · id + id * id</h4><Tree/></div></>:<TopicVisual lesson={l.id} index={0}/>}</div><div className="actions"><Link className="primary" to={lessonUrl(l.id)}><Play size={15}/> Continue lesson</Link><Link to="/chapter/4/summary">Chapter summary</Link></div></section><QuizPreview lesson={l}/></div><div className="center-stack"><ProgressCard/><section className="panel continue"><div className="eyebrow">CONTINUE LEARNING</div><h3>{l.title}</h3><div className="bar"><i style={{width:Math.round(p.done.length/9*100)+'%'}}/></div><Link className="primary" to={lessonUrl(l.id)}>Continue <ArrowRight size={15}/></Link></section><section className="panel"><h3>Chapter resources</h3><Link className="resource-link" to="/documents/4"><FileText size={15}/> Original PDF</Link><Link className="resource-link" to="/chapter/4/summary">Chapter summary</Link><Link className="resource-link" to="/resources/flashcards">Flashcards</Link></section></div></div></>
}
function Explanation({topic}){
 const [show,setShow]=React.useState(false),steps=notes[topic[0]]||[];
 return <section className="teaching"><h3><NotebookPen size={17}/> Understanding the concept</h3><div className="teaching-steps">{steps.map(([title,en,ar],i)=><div className="teaching-step" key={title}><span>{i+1}</span><div><b>{title}</b><p>{en}</p><p className="arabic" dir="rtl">{ar}</p></div></div>)}</div><button className="text-btn" onClick={()=>setShow(!show)}>{show?'Hide':'Show'} topic explanation</button>{show&&<p className="arabic reveal">{topic[1]}</p>}</section>
}
function TopicExample({topic}){
 const example=examples[topic[0]];
 if(!example)return <section className="worked-example-detail"><div className="eyebrow">WORKED EXAMPLE</div><h3>{topic[0]}</h3><p>{topic[2]}</p><p className="arabic" dir="rtl">{topic[1]}</p></section>;
 return <section className="worked-example-detail"><div className="eyebrow">WORKED EXAMPLE · {example.title}</div><h3>{example.en}</h3><p className="arabic" dir="rtl">{example.ar}</p><ol>{example.steps.map((step,i)=><li key={i}><span>{i+1}</span><code>{step}</code></li>)}</ol></section>
}
export function Lesson(){
 const {id}=useParams(),[searchParams]=useSearchParams(),l=lessons.find(x=>x.id===Number(id)),p=useProgress();
 const [tab,setTab]=React.useState('Lesson'),[index,setIndex]=React.useState(Number(searchParams.get('topic'))||0),[pages,setPages]=React.useState(false),[page,setPage]=React.useState(null);
 React.useEffect(()=>{if(l){p.update({last:l.id});window.scrollTo(0,0)}setTab('Lesson');setIndex(Number(searchParams.get('topic'))||0);setPages(false);setPage(null)},[id,searchParams]);
 if(!l)return <Link to="/chapter/4">Chapter dashboard</Link>;
 const topics=getLessonTopics(l),t=topics[index]||topics[0],sec=topicMap[l.id][index]?.[0]||'4.1',range=topicPages[l.id][index],done=p.done.includes(l.id);
 return <div className="lesson-layout"><section className="panel lesson-main"><div className="lesson-heading"><div><div className="eyebrow">CHAPTER 4 · LESSON {l.id} OF 9</div><h1>{l.id}. {l.title}</h1><div className="arabic">{l.ar}</div></div><Link className="back-link" to="/chapter/4">← Chapter</Link></div>
 <div className="tabs">{['Lesson','Examples','Quiz'].map(v=><button key={v} className={tab===v?'active':''} onClick={()=>setTab(v)}>{v}</button>)}</div>
 <div className="lesson-topic-details">{tab==='Quiz'?<TopicQuiz key={l.id+'-'+index} topic={t}/>:tab==='Examples'?<div className="examples-mode"><TopicExample key={t[0]} topic={t}/><TopicVisual lesson={l.id} index={index}/></div>:<><div className="key-concept"><span className="concept-icon"><Sparkles size={19}/></span><div><b>Key Concept · المفهوم الأساسي</b><h2>{t[0]}</h2><p>{t[2]}</p><p className="arabic" dir="rtl">{t[1]}</p></div></div>
 {(l.id===2&&index===0||l.id===3&&index===0)&&<div className="worked-example"><div><h4>Grammar · القواعد</h4><Rules/></div><div><h4>Parse tree · id + id * id</h4><Tree/></div></div>}
 <TopicVisual lesson={l.id} index={index}/><Explanation key={t[0]} topic={t}/>
 <section className="source-section">{range?<><button onClick={()=>setPages(!pages)}>{pages?'Hide':'View'} lecture pages · {range[0]}–{range[1]}</button>{pages&&<><div className="slide-strip">{Array.from({length:range[1]-range[0]+1},(_,i)=>range[0]+i).map(n=><button className={(page||range[0])===n?'chosen':''} key={n} onClick={()=>setPage(n)}>{n}</button>)}</div><PdfViewer key={page||range[0]} initial={page||range[0]} range={range}/><Link className="resource-link" to={'/documents/4?page='+(page||range[0])}>Open original PDF</Link></>}</>:<p className="arabic">موضوع تكميلي محفوظ من المحتوى السابق، ولا يظهر له قسم مطابق في ملف المحاضرة المتاح.</p>}</section></>}</div>
 <div className="lesson-footer"><button onClick={()=>p.update(s=>({done:done?s.done.filter(x=>x!==l.id):[...s.done,l.id]}))}>{done?'✓ Completed':'Mark as completed'}</button><button onClick={()=>p.update(s=>({saved:s.saved.includes(l.id)?s.saved.filter(x=>x!==l.id):[...s.saved,l.id]}))}><Bookmark size={14}/> {p.saved.includes(l.id)?'Saved':'Save'}</button><span/>{l.id>1&&<Link to={lessonUrl(l.id-1)}>← Previous</Link>}{l.id<9&&<Link className="primary" to={lessonUrl(l.id+1)}>Next →</Link>}</div></section><aside className="center-stack"><ProgressCard/><LessonList active={l.id} activeTopic={index}/><Link className="resource-link" to="/chapter/4">← Chapter dashboard</Link></aside></div>
}







