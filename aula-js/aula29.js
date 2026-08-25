const prompt = require ("prompt-sync")();

const professor = prompt("O professor veio? digite SIM ou NÃO");
console.log(professor)
if(professor == "sim"){
	console.log(professor)

	console.log("o professor veio!")
} else {
	console.log(professor)
	console.log("professor ta demitido!")
}