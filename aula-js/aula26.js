const prompt = require ("prompt-sync")();
let numero1 = Number(prompt("Digite um numero:"));
let numero2 = Number(prompt("Digite um outro numero:"));

let soma = numero1 + numero2;
let subtracao = numero1 - numero2;
let multiplicacao = numero1 * numero2;
let divisao = numero1 / numero2;

console.log("A soma é: " + soma);
console.log("A subtração é: " + subtracao);
console.log("A multiplicação é: " + multiplicacao);
console.log("A divisão é: " + divisao);