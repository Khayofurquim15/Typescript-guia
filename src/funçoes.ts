
const nome: string = 'khayo';

function sayHello(nomeUsu: string): void {
    console.log(`Ola ${nomeUsu}, seja em vindo`);
};

sayHello(nome);

type Produto = {
    nome: string;
    valor: number;
    categoria: string;
    desconto?: number;
};

const produtos: Produto[] = [

    {nome: 'banana', valor: 12, categoria:'comida'},
    {nome: 'maça', valor: 5, categoria:'comida', desconto: 12,},
    {nome: 'camisa', valor: 38, categoria: 'roupa', desconto: 5}
];

const categoria: string = 'comida';

const valorTotal: number = produtos.reduce((acc, prod)=> acc + prod.valor , 0);

const filtrar = produtos.filter((prod)=> prod.categoria == categoria);

console.log(filtrar);