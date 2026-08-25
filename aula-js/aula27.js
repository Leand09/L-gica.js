const prompt = require ("prompt-sync")();

let celsius = Number(prompt("Digite sua temperatura atual!:")); 

let fahrenheit = celsius * 9 /5 +32;

console.log(celsius+  "℃  equivalem em fahrenheit a: " +fahrenheit+"°F");

