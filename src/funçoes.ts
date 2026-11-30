
const nome: string = 'khayo';

function sayHello(nomeUsu: string): void {
    console.log(`Ola ${nomeUsu}, seja em vindo`);
};

sayHello(nome);

type Produto = {
    nome: string;
    valor: number;
    deconto?: number;
};

const produtos: Produto[] = [
    {
        nome: 'banana',
        valor: 12,
    },
    {
        nome: 'maça',
        valor: 5,
        deconto: 12,
    },
];

console.log(produtos);