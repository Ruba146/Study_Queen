export const matching=[
 [['Lexer','Produces tokens'],['Parser','Checks token structure'],['Parse tree','Represents syntactic structure']],
 [['Terminal','Appears in the generated string'],['Nonterminal','Can be expanded'],['Start symbol','Begins a derivation']],
 [['Root','Start symbol'],['Internal node','Production application'],['Leaves','Yield of the tree']],
 [['Precedence','Relative binding strength'],['Associativity','Grouping at equal precedence'],['Ambiguity','Multiple parse trees for one string']],
 [['Left recursion','A derivation begins with its own nonterminal'],['Left factoring','Extracts a shared prefix'],['Empty string','Written ε']],
 [['FIRST','Possible initial terminals'],['FOLLOW','Possible following terminals'],['LL(1)','One lookahead token']],
 [['Shift','Push the next token'],['Reduce','Replace a handle by its head'],['Accept','Finish a successful parse']],
 [['Closure','Adds items for a nonterminal after the dot'],['GOTO','Advances over a grammar symbol'],['ACTION','Selects a parser action']],
 [['Panic mode','Skip to a synchronization point'],['Left associativity','Group equal precedence to the left'],['Dangling else','Attach to the nearest unmatched if']]
];
