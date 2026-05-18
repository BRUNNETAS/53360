import antlr4 from 'antlr4';
import fs from 'fs';

import SecurityDSLLexer from './generated/SecurityDSLLexer.js';
import SecurityDSLParser from './generated/SecurityDSLParser.js';
import CustomSecurityVisitor from './CustomSecurityVisitor.js';

const input = fs.readFileSync('input.txt', 'utf8');

const chars = new antlr4.InputStream(input);
const lexer = new SecurityDSLLexer(chars);

const tokens = lexer.getAllTokens();

console.log("TABLA LEXEMAS / TOKENS");
console.log("----------------------");

tokens.forEach(token => {
    console.log(`${token.text} -> ${SecurityDSLLexer.symbolicNames[token.type]}`);
});

const lexer2 = new SecurityDSLLexer(new antlr4.InputStream(input));
const tokenStream = new antlr4.CommonTokenStream(lexer2);

const parser = new SecurityDSLParser(tokenStream);
const tree = parser.dsl();

console.log("\nÁRBOL SINTÁCTICO");
console.log(tree.toStringTree(parser.ruleNames));

const visitor = new CustomSecurityVisitor();

console.log("\nTRADUCCIÓN A JAVASCRIPT");
console.log("-----------------------");
console.log(visitor.visit(tree));
