function somar(a, b){
  return a + b;
}

var v1 = "Hello";
var v2 = "World";

console.log(v1 + " " + v2);
console.log(somar(2000, 20));


var exponencia = require ("./exponenciacao.js") ;
console.log (exponencia (1 ,2) );


var fracaoResult = require ("./fracao.js") ;
console.log (fracaoResult (10,2) );

const lds = require ('lodash');
console.log (lds.divide (20,5));

var numAleatorio = require ("./numAleatorio.js");
var calculadora = require ("./calculadora.js");

console.log (numAleatorio());

console.log (calculadora.adicao (numAleatorio(), numAleatorio()));
console.log (calculadora.subtracao (numAleatorio(), numAleatorio()));
console.log (calculadora.multiplicacao (numAleatorio(), numAleatorio()));
console.log (calculadora.divisao (numAleatorio(), numAleatorio()));

