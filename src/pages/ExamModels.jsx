import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,Download,FileText,Play,Sparkles} from 'lucide-react';

const models=['A','B','C','D'];

export function ExamModels(){
 return <main className="exam-models-page">
  <header className="panel exam-models-hero"><div><span className="eyebrow">STUDY QUEEN · COMPILER CONSTRUCTION</span><h1>Final Test Bank</h1><p>Compiler Construction test banks and four advanced mock exams for Chapters 4–6.</p></div><Sparkles size={34}/></header>
  <Link className="resource-link exam-back" to="/courses"><ArrowLeft size={15}/> Back to courses</Link>
  <h2 className="exam-model-section-title">Mixed test banks</h2>
  <div className="exam-model-grid">{models.map((id,index)=><article className="panel exam-model-tile" key={id}>
   <div className="exam-model-tile-head"><span className="exam-model-number">{String(index+1).padStart(2,'0')}</span><div><h2>Compiler mock final · Model {id}</h2><p>Chapters 4–6 · 15 questions · 50 marks</p></div></div>
   <div className="exam-model-tags"><span>8 multiple choice</span><span>2 true / false</span><span>5 written & drawing</span></div>
   <div className="exam-model-actions"><a className="resource-link" href={`/documents/mixed-final-exam-model-${id.toLowerCase()}.pdf`} download><Download size={16}/> Download PDF</a><Link className="primary" to={`/exam-models/${id}`}><Play size={15}/> Take online test</Link></div>
   <div className="exam-model-note"><FileText size={15}/> Online questions follow the supplied PDF model, with solutions after submission.</div>
  </article>)}</div>
  <h2 className="exam-model-section-title">Advanced mock exams</h2>
  <div className="exam-model-grid">{[1,2,3,4].map(number=><article className="panel exam-model-tile" key={`essay-${number}`}>
   <div className="exam-model-tile-head"><span className="exam-model-number essay">{String.fromCharCode(64+number)}</span><div><h2>Advanced Mock Exam {String.fromCharCode(64+number)}</h2><p>Chapters 4–6 · 30 questions</p></div></div>
   <div className="exam-model-tags"><span>12 multiple choice</span><span>8 true / false</span><span>10 written & applied</span></div>
   <div className="exam-model-actions"><a className="resource-link" href={`/documents/advanced-mock-exam-${String.fromCharCode(96+number)}.pdf`} download><Download size={16}/> Download PDF</a><Link className="primary" to={`/exam-models/E${number}`}><Play size={15}/> Solve online</Link></div>
   <div className="exam-model-note"><FileText size={15}/> Open each question’s solution when you are ready to check your answer.</div>
  </article>)}</div>
 </main>
}
