let valor1 = parseInt(prompt("Escreva o primeiro valor"));
let valor2 = parseInt(prompt("Escreva o segundo valor"));
let valor3 = parseInt(prompt("Escreva o terceiro valor"));

let maior, meio, menor;

if (valor1 > valor2 && valor1 > valor3) {
  maior = valor1;
} else if (valor2 > valor1 && valor2 > valor3) {
  maior = valor2;
} else {
  maior = valor3;
}

if (valor1 < valor2 && valor1 < valor3) {
  menor = valor1;
} else if (valor2 < valor1 && valor2 < valor3) {
  menor = valor2;
} else {
  menor = valor3;
}

if (valor1 !== menor && valor1 !== maior) {
  meio = valor1;
} else if (valor2 !== menor && valor2 !== maior) {
  meio = valor2;
} else {
  meio = valor3;
}

alert("A ordem crescente dos valores fica: " + menor + ", " + meio + ", " + maior);
