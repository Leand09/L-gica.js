const prompt = require ("prompt-sync")();

let produto = prompt("Digite o nome do produto!:")
let preco = Number(prompt("Digite o preço!:"));
let quantidade = Number(prompt("Digite a quantidade!:"));
let precototal = preco*quantidade;

console.log("a/o "  +produto+ " tem " +quantidade+  " ficou "+precototal+"R$");