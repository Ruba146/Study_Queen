import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,BookOpen,ClipboardList,FileText,Play} from 'lucide-react';

export function QuickActions({start,summary,test,practice}){
 return <section className="panel quick-actions chapter-quick-actions"><h3><ClipboardList size={17}/> Quick actions</h3><div className="actions"><Link className="primary" to={start}><Play size={14}/> Start studying</Link><Link to={summary}><BookOpen size={14}/> Chapter summary</Link><Link to={test}><ArrowRight size={14}/> Full test</Link><Link to={practice}><FileText size={14}/> Question bank & diagram practice</Link></div></section>;
}
