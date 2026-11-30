
// tipos basicos //

let age: number = 5; // apenas number //
const nome: string = 'khayo'; // apenas string //
const isValid: boolean = true; // apenas boolean //
let idk: any = 12; // valor misto //

idk = false;
idk = 'ola';

const ids: number[] = [1, 2, 3, 4];

// tupla // orderm de valores //

const pessoa: [string, number, boolean] = ['pedro', 12, true];

const pessoas: [string, number, boolean][] = [
    ['joao', 19, false],
    ['maria', 17, true]
];

// intersections //

let produtoId: number | string | boolean = 12;

produtoId = 'ola';

// Enum //

enum Direction {
    up = 1,
    down = 2
}

const direction = Direction.up
console.log(pessoa);
console.log('tudo certo...'); 
// 1-compile npx tsc // 2-execute node dist/index.js // 