var calculadora = new Object();

calculadora.adicao = (a,b) => {return a + b};
calculadora.subtracao = (a,b) => {return a - b};
calculadora.multiplicacao = (a,b) => {return a * b};
calculadora.divisao = (a,b) => {return a / b};

module.exports = calculadora;