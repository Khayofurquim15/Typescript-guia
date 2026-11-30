"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nome = 'khayo';
function sayHello(nomeUsu) {
    console.log(`Ola ${nomeUsu}, seja em vindo`);
}
;
sayHello(nome);
const produtos = [
    { nome: 'banana', valor: 12, categoria: 'comida' },
    { nome: 'maça', valor: 5, categoria: 'comida', desconto: 12, },
    { nome: 'camisa', valor: 38, categoria: 'roupa', desconto: 5 }
];
const categoria = 'comida';
const valorTotal = produtos.reduce((acc, prod) => acc + prod.valor, 0);
const filtrar = produtos.filter((prod) => prod.categoria == categoria);
console.log(filtrar);
//# sourceMappingURL=fun%C3%A7oes.js.map