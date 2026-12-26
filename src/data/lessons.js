export const lessons=[
['Introduction','المقدمة',0,0],
['Context-Free Grammars (CFG)','القواعد الخالية من السياق',1,0],
['Derivations & Parse Trees','الاشتقاقات وأشجار التحليل',1,3],
['Ambiguity','الغموض',1,4],
['Left Recursion & Left Factoring','العودية اليسارية والعامل المشترك',2,2],
['Top-Down Parsing','التحليل من أعلى لأسفل',3,0],
['Bottom-Up Parsing','التحليل من أسفل لأعلى',4,0],
['LR Parsing','تحليل LR',5,1],
['Using Ambiguous Grammars','استخدام القواعد الملتبسة',7,0]
].map(([title,ar,section,topic],i)=>({id:i+1,title,ar,section,topic}));
export const course={title:'Compiler Construction',chapter:'Syntax Analysis',number:4,pdf:'/documents/chapter-4-syntax-analysis.pdf'};
