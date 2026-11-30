"use strict";
// tipos basicos //
Object.defineProperty(exports, "__esModule", { value: true });
let age = 5; // apenas number //
const nome = 'khayo'; // apenas string //
const isValid = true; // apenas boolean //
let idk = 12; // valor misto //
idk = false;
idk = 'ola';
const ids = [1, 2, 3, 4];
// tupla // orderm de valores //
const pessoa = ['pedro', 12, true];
const pessoas = [
    ['joao', 19, false],
    ['maria', 17, true]
];
// intersections //
let produtoId = 12;
produtoId = 'ola';
// Enum //
var Direction;
(function (Direction) {
    Direction[Direction["up"] = 1] = "up";
    Direction[Direction["down"] = 2] = "down";
})(Direction || (Direction = {}));
const direction = Direction.up;
console.log(pessoa);
console.log('tudo certo...');
// 1-compile npx tsc // 2-execute node dist/index.js // 
//# sourceMappingURL=index.js.map