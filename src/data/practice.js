export const practical=[
 ['For tokens id + ; what should the parser report?','Syntax error','Lexical error','Accept','The operator lacks a right operand.'],
 ['Given E → id, which string is generated?','id','+ id','id +','The only production replaces E with id.'],
 ['In id + id * id, which operation is grouped first under the E/T/F grammar?','Multiplication','Addition','Neither','T contains multiplication, so it binds more tightly.'],
 ['Which expression demonstrates two groupings under E → E + E | E * E | id?','id + id * id','id','id + id','The mixed operators can each be at the root.'],
 ['Factor A → ab | ac. Which prefix is extracted?','a','b','c','Both alternatives begin with a.'],
 ['If FIRST(T′) = {*, ε}, which lookahead selects T′ → * F T′?','*','+','$','The production begins with *.'],
 ['With stack $ F and rule T → F, what is the reduced stack?','$ T','$ F T','$','Reduction replaces the handle F with T.'],
 ['For item S → · a, what is the item after shifting a?','S → a ·','S → · a','S → · S','The dot advances across a.'],
 ['In if E1 then if E2 then S1 else S2, which if receives else by convention?','The inner if','The outer if','Neither','The nearest unmatched if receives the else.']
];
export const truthReasons=[
 'The lexical analyzer supplies tokens to the parser.',
 'ε is the empty string.',
 'The frontier is read from left to right.',
 'Ambiguity means at least one sentence has multiple parse trees.',
 'Factoring pulls the common prefix out of alternatives.',
 'FOLLOW contains terminals and possibly the end marker, never ε.',
 'Shift pushes the next input token onto the stack.',
 'The dot marks the position in a production, not an input token.',
 'The usual rule attaches else to the nearest unmatched if.'
];
