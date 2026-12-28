import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,BookOpen,Download,Lightbulb,Search} from 'lucide-react';
import guide from '../data/formulaGuide.json';

export function FormulaGuide(){
 const [chapterId,setChapterId]=React.useState(8),[query,setQuery]=React.useState('');
 const chapter=guide.chapters.find(item=>item.id===chapterId);
 const formulas=chapter.formulas.filter(item=>!query||`${item.name} ${item.equation} ${item.meaning} ${item.example}`.toLowerCase().includes(query.toLowerCase()));
 return <main className="formula-guide-page">
  <header className="panel formula-guide-hero"><div><span className="eyebrow">APPLIED MACHINE LEARNING · CHAPTERS 8–14</span><h1>Formula Guide <span lang="ar">· القوانين</span></h1><p>Browse the equations, what each one means, and a worked example. Select a chapter, then open any formula.</p></div><a className="resource-link" href="/documents/cecs416-formula-guide-chapters-8-14.pdf" download><Download size={17}/> Download full guide</a></header>
  <Link className="resource-link formula-guide-back" to="/courses"><ArrowLeft size={15}/> Back to courses</Link>
  <section className="panel formula-guide-notation"><b>Notation reminder</b><p>{guide.notation}</p></section>
  <nav className="formula-guide-chapters" aria-label="Formula chapters">{guide.chapters.map(item=><button key={item.id} type="button" className={chapterId===item.id?'active':''} onClick={()=>{setChapterId(item.id);setQuery('')}}>Chapter {item.id}</button>)}</nav>
  <header className="panel formula-chapter-heading"><span className="eyebrow">CHAPTER {chapter.id}</span><h2>{chapter.title}</h2>{chapter.formulas.length>0&&<label className="formula-guide-search"><Search size={16}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search formulas…"/></label>}</header>
  {chapter.formulas.length?<div className="formula-list">{formulas.map((item,index)=><article className="panel formula-card expanded" key={`${chapter.id}-${item.name}`}>
   <div className="formula-card-toggle"><span className="formula-card-index">{String(index+1).padStart(2,'0')}</span><b>{item.name}</b></div>
   <div className="formula-card-content"><div className="formula-equation"><span className="eyebrow">FORMULA</span><strong>{item.equation}</strong></div><section><h3>What it means</h3><p>{item.meaning}</p></section><section className="formula-worked"><h3>Worked example</h3><p>{item.example}</p></section></div>
  </article>)}{!formulas.length&&<div className="panel formula-empty">No formulas match that search.</div>}</div>:<section className="panel formula-concept"><span className="formula-concept-icon"><Lightbulb size={22}/></span><div><h3>Conceptual chapter · no standard calculation formula</h3><p>{chapter.concept}</p><h3>Applied example</h3><p>{chapter.example}</p></div></section>}
  {chapter.note&&<section className="panel formula-chapter-note"><BookOpen size={19}/><div><b>Lecture note</b><p>{chapter.note}</p></div></section>}
  <section className="panel formula-checklist"><h2>Quick formula checklist</h2><ul>{guide.checklist.map(item=><li key={item}>{item}</li>)}</ul><div className="formula-exam-tip"><Lightbulb size={18}/><p><b>Exam tip:</b> {guide.examTip}</p></div></section>
 </main>
}
