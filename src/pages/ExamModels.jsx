import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,Download,FileText,Play,Sparkles} from 'lucide-react';

const models=['A','B','C','D'];

export function ExamModels(){
 return <main className="exam-models-page">
  <header className="panel exam-models-hero"><div><span className="eyebrow">STUDY QUEEN · ALL CHAPTERS</span><h1>Final Test Bank</h1><p>Four mixed test models covering Chapters 8–14. Download each PDF or solve all 100 questions online.</p></div><Sparkles size={34}/></header>
  <Link className="resource-link exam-back" to="/courses"><ArrowLeft size={15}/> Back to courses</Link>
  <div className="exam-model-grid">{models.map((id,index)=><article className="panel exam-model-tile" key={id}>
   <div className="exam-model-tile-head"><span className="exam-model-number">{String(index+1).padStart(2,'0')}</span><div><h2>Mixed test · Model {id}</h2><p>Chapters 8–14 · 100 questions</p></div></div>
   <div className="exam-model-tags"><span>30 multiple choice</span><span>20 true / false</span><span>50 written</span></div>
   <div className="exam-model-actions"><a className="resource-link" href={`/documents/mixed-final-exam-model-${id.toLowerCase()}.pdf`} download><Download size={16}/> Download PDF</a><Link className="primary" to={`/exam-models/${id}`}><Play size={15}/> Take online test</Link></div>
   <div className="exam-model-note"><FileText size={15}/> Includes the original model and answer key.</div>
  </article>)}</div>
 </main>
}
