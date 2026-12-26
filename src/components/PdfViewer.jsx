import React from 'react';
import {useSearchParams} from 'react-router-dom';
import {useParams} from 'react-router-dom';
import {chapterPageCounts,chapterPdfFiles} from '../data/chapters56';
import * as pdfjs from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc=worker;
export function PdfViewer({initial=1,range=null,chapter=4,file=null,title='Original lecture PDF'}){
 const canvas=React.useRef(null),[doc,setDoc]=React.useState(null),[page,setPage]=React.useState(initial),[error,setError]=React.useState(''),[rendering,setRendering]=React.useState(true);
 React.useEffect(()=>{let live=true;setDoc(null);setError('');const task=pdfjs.getDocument(import.meta.env.BASE_URL+'documents/'+(file||chapterPdfFiles[chapter]));task.promise.then(d=>{if(live)setDoc(d)}).catch(()=>{if(live)setError('Unable to load the lecture PDF.')});return()=>{live=false;task.destroy()}},[chapter,file]);
 React.useEffect(()=>{if(!doc)return;let live=true,task;setRendering(true);doc.getPage(page).then(p=>{if(!live||!canvas.current)return;const v=p.getViewport({scale:1.4}),c=canvas.current;c.width=v.width;c.height=v.height;task=p.render({canvasContext:c.getContext('2d'),viewport:v});return task.promise}).then(()=>{if(live)setRendering(false)}).catch(e=>{if(live&&e.name!=='RenderingCancelledException'){setError('Unable to render this page.');setRendering(false)}});return()=>{live=false;task?.cancel()}},[doc,page]);
 const min=range?.[0]||1,max=range?.[1]||doc?.numPages||chapterPageCounts[chapter]||152;
 return <div className="pdf-viewer"><h4>{title}</h4>{error&&<p role="alert">{error}</p>}<div className="actions"><button disabled={page<=min} onClick={()=>setPage(page-1)}>← Previous page</button><label>Page <input aria-label="PDF page" type="number" min={min} max={max} value={page} onChange={e=>{const n=Number(e.target.value);if(n>=min&&n<=max)setPage(n)}}/> / {max}</label><button disabled={!doc||page>=max} onClick={()=>setPage(page+1)}>Next page →</button></div>{rendering&&<p>Loading page…</p>}<canvas ref={canvas} className="pdf-canvas" aria-label={'Lecture page '+page}/></div>
}
export function Document(){const {chapterId='4'}=useParams(),chapter=Number(chapterId),[params]=useSearchParams();const n=Number(params.get('page')),max=chapterPageCounts[chapter]||152;return <section className="panel"><h1>Chapter {chapter} · Original PDF</h1><PdfViewer key={chapter} chapter={chapter} initial={n>=1&&n<=max?n:1}/></section>}

