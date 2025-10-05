let valor1 = parseInt(prompt("Escreva o primeiro valor:"));
let valor2 = parseInt(prompt("Escreva o segundo valor:"));

let resultado;

if (valor1 > valor2) {
  resultado = "Primeiro é maior";
} else if (valor1 < valor2) {
  resultado = "Segundo maior";
} else {
  resultado = "Números iguais";
}

alert(resultado);
