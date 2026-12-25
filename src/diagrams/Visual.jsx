import React from 'react';
import {TreeDeciduous,GitBranch,Layers,Table2,ArrowRight,Workflow} from 'lucide-react';
const purple='#7135a5',pink='#e84c9b';
const grammar=['E → T E′','E′ → + T E′ | ε','T → F T′','T′ → * F T′ | ε','F → ( E ) | id'];
export {grammar};
const n=(label,...children)=>({label,children});
const id=()=>n('F',n('id'));
const term=()=>n('T',id(),n('T′',n('ε')));
const product=()=>n('T',id(),n('T′',n('*'),id(),n('T′',n('ε'))));
const complete=()=>n('E',term(),n('E′',n('+'),product(),n('E′',n('ε'))));
const atom=()=>n('E',n('id'));
const binary=(a,op,b)=>n('E',a,n(op),b);
export function Tree({root=complete(),title='Parse tree'}){
 const [selected,setSelected]=React.useState(null);
 let leaves=0,depth=0,edges=[],nodes=[];
 function visit(t,d){depth=Math.max(depth,d);const kids=t.children.map(c=>visit(c,d+1));const x=kids.length?(kids[0].x+kids[kids.length-1].x)/2:leaves++*54+28;const item={x,y:25+d*49,label:t.label,leaf:!kids.length};nodes.push(item);kids.forEach(k=>edges.push([item,k]));return item}
 visit(root,0);const width=Math.max(56,leaves*54),height=50+depth*49;
 return <svg role="img" aria-label={title} viewBox={`0 0 ${width} ${height}`} className="tree-svg"><title>{title}</title>{edges.map(([a,b],i)=><line key={i} x1={a.x} y1={a.y+13} x2={b.x} y2={b.y-13} stroke="#866598" strokeWidth="1.7"/>)}{nodes.map((a,i)=><g key={i} role="button" tabIndex={0} aria-label={'Explore node '+a.label} onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')setSelected(i)}}><rect x={a.x-20} y={a.y-13} width="40" height="26" rx="12" fill={selected===i?'#f5a8d3':a.leaf?'#e4f4e9':'#efdafa'} stroke={a.leaf?'#62ad83':purple}/><text x={a.x} y={a.y+4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#39204d">{a.label}</text></g>)}</svg>
}
export function Flow(){return <div className="flow">{['Tokens','Parser','Parse Tree'].map((v,i)=><React.Fragment key={v}>{i>0&&<ArrowRight size={17}/>}<span>{v}</span></React.Fragment>)}</div>}
export function Rules({rules=grammar}){return <pre className="rules">{rules.join('\n')}</pre>}
export function DataTable({headers,rows}){return <div className="table-wrap"><table><thead><tr>{headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}
export function Visual({lesson,topic}){
 const common={2:'Grammar components',3:'Complete parse tree · id + id * id',4:'Two parses of id + id * id',5:'Grammar transformations',6:'Predictive parsing',7:'Shift-reduce stack',8:'LR item transitions',9:'Precedence and ambiguity'};
 if(lesson===1)return <div className="visual"><h4>Compiler pipeline</h4><Flow/><p>Source program → Lexical analyzer → tokens → parser</p></div>;
 if(lesson===2)return <div className="visual"><h4><Layers size={16}/> Grammar components</h4><DataTable headers={['Symbol','Meaning','Example']} rows={[['V','Nonterminals','E, T, F'],['T','Terminals','id, +, *, ( , )'],['P','Productions','E → E + T | T'],['S','Start symbol','E']]}/></div>;
 if(lesson===3)return <div className="visual"><h4><GitBranch size={16}/> {common[lesson]}</h4><Tree/></div>;
 if(lesson===4||lesson===9)return <div className="visual"><h4>{common[lesson]}</h4><Rules rules={['E → E + E | E * E | ( E ) | id']}/><div className="tree-pair"><div><b>id + id * id (plus root)</b><Tree root={binary(atom(),'+',binary(atom(),'*',atom()))}/></div><div><b>id + id * id (multiply root)</b><Tree root={binary(binary(atom(),'+',atom()),'*',atom())}/></div></div></div>;
 if(lesson===5)return <div className="visual"><h4>{common[lesson]}</h4><div className="transform"><Rules rules={['E → E + T | T']}/><ArrowRight/><Rules rules={['E → T E′','E′ → + T E′ | ε']}/></div><h4>Left factoring</h4><Rules rules={['A → αβ₁ | αβ₂','A → αA′','A′ → β₁ | β₂']}/></div>;
 if(lesson===6&&topic===1)return <div className="visual"><h4>FIRST and FOLLOW</h4><Rules/><DataTable headers={['Nonterminal','FIRST','FOLLOW']} rows={[['E','(, id','), $'],['E′','+, ε','), $'],['T','(, id','+, ), $'],['T′','*, ε','+, ), $'],['F','(, id','*, +, ), $']]}/></div>;
 if(lesson===6&&topic===2)return <div className="visual"><h4>LL(1) parsing table</h4><Rules/><DataTable headers={['','id','(','+','*',')','$']} rows={[['E','T E′','T E′','—','—','—','—'],['E′','—','—','+ T E′','—','ε','ε'],['T','F T′','F T′','—','—','—','—'],['T′','—','—','ε','* F T′','ε','ε'],['F','id','( E )','—','—','—','—']]}/></div>;
 if(lesson===6)return <div className="visual"><h4>Top-down parse tree</h4><Rules/><Tree/></div>;
 if(lesson===7)return <div className="visual"><h4>Shift-reduce · id * id</h4><Rules rules={['E → T','T → T * F | F','F → id']}/><DataTable headers={['Stack','Input','Action']} rows={[['$','id * id $','Shift'],['$ id','* id $','Reduce F → id'],['$ F','* id $','Reduce T → F'],['$ T','* id $','Shift'],['$ T *','id $','Shift'],['$ T * id','$','Reduce F → id'],['$ T * F','$','Reduce T → T * F'],['$ T','$','Reduce E → T'],['$ E','$','Accept']]}/></div>;
 if(lesson===8)return <div className="visual"><h4>LR(0) state transitions</h4><DataTable headers={['State','Items']} rows={[['I₀',"S′ → · S ; S → · a"],['I₁',"S′ → S ·"],['I₂',"S → a ·"]]}/><div className="flow"><span>I₁</span><ArrowRight/><span>I₀ → a</span><ArrowRight/><span>I₂</span></div><p>GOTO(I₀, S) = I₁ · GOTO(I₀, a) = I₂</p></div>;
 return <div className="visual"><h4>Syntax error recovery</h4><DataTable headers={['Strategy','Action']} rows={[['Panic mode','Skip input to a synchronizing token such as ; or }'],['Phrase level','Insert, delete or replace a nearby token'],['Global correction','Minimize token edits']]}/></div>
}

