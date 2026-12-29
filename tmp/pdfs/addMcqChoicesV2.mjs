import fs from 'node:fs';
const path='src/data/compilerChapter4TestBankVersion2.json';
const data=JSON.parse(fs.readFileSync(path,'utf8'));
const distractors=[
['Converts source characters into tokens.','Assigns memory addresses to variables.','Generates target machine code.'],
['Terminals that may follow A.','Non-terminals that appear after A.','All terminals in the grammar.'],
['ε','FIRST(S)','The last terminal in the grammar.'],
['Yes; it marks a nullable non-terminal.','Only when A is the start symbol.','Only in the parsing table.'],
['For each terminal in FOLLOW(A).','For every terminal in FIRST(A).','Only in the $ column.'],
['Put A→α under each symbol in FIRST(A).','Remove A→α from the table.','Add A→α to FOLLOW(A).'],
['The grammar is ambiguous.','The parser must use two lookahead symbols.','The cell marks successful acceptance.'],
['A rightmost derivation.','A bottom-up reduction sequence.','A postfix derivation.'],
['Producing a rightmost derivation.','Using two lookahead symbols.','Scanning the input from right to left.'],
['To remove ε-productions.','To eliminate left recursion.','To guarantee the grammar is unambiguous.'],
['A→αA | β.','A→A | β.','A→α | β.'],
['One α only, with no stopping option.','An alternative start symbol.','Repeated β followed by α.'],
['Any terminal in the input.','The prefix on the parser stack before a shift.','The final symbol of a production.'],
['Replaces the handle with a non-terminal.','Moves the parser directly to accept.','Removes the stack top without replacement.'],
['Pushes the next input token onto the stack.','Replaces the input buffer.','Adds a lookahead symbol to a production.'],
['A set containing only FOLLOW terminals.','A parser transition on a terminal only.','A completed derivation tree.'],
['β is recognized and α is expected next.','The production is complete and parsing must accept.','No part of the right side has been recognized.'],
['It removes ambiguity from the grammar.','It eliminates left recursion.','It adds lookaheads to every item.'],
['Whenever any item is complete.','After any reduction.','When the parser stack becomes empty.'],
['Items with terminals after the dot.','Items for every production in the grammar.','Completed items only.'],
['Moves the dot before X and adds FOLLOW symbols.','Computes FIRST and FOLLOW of X.','Reduces every completed item in I.'],
['A prefix containing terminals only.','Any input prefix after all handles are reduced.','A prefix extending past the right end of the rightmost handle.'],
['Two-symbol lookahead.','A production head followed by a dot.','A FOLLOW set instead of an item.'],
['On every terminal in FOLLOW(A).','Only when the stack is empty.','Whenever the end-marker appears.'],
['Merge all states in the automaton.','Merge states having identical lookahead sets only.','Delete states with completed items.'],
['The FIRST set of the right side.','Every terminal in the grammar.','The transition symbol of the LR(0) automaton.'],
['A reduce/reduce conflict.','An accept/shift conflict.','A shift/shift conflict.'],
['A shift/reduce conflict.','A shift/accept conflict.','A reduce/accept conflict.'],
['They automatically remove every ambiguity.','They determine tokenization.','They remove the need for grammar productions.'],
['Which if statement begins the program.','Whether an if has a condition.','Whether the nearest unmatched if exists.']
];
data.mcq=data.mcq.map((item,index)=>{
 const correct=item.answer,choices=[...distractors[index]];
 const correctAt=(index*3+1)%4;
 choices.splice(correctAt,0,correct);
 return {...item,explanation:correct,options:choices,answer:String.fromCharCode(65+correctAt)};
});
fs.writeFileSync(path,JSON.stringify(data,null,2));
console.log('choice counts',data.mcq.length,data.mcq.filter(q=>q.options.length!==4||q.options[q.answer.charCodeAt(0)-65]!==q.explanation).length);
