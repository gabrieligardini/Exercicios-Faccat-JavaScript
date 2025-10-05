let A = parseFloat(prompt("Digite o valor do lado A:"));
let B = parseFloat(prompt("Digite o valor do lado B:"));
let C = parseFloat(prompt("Digite o valor do lado C:"));

let triangulo;

if (A < B + C && B < A + C && C < A + B) {
  triangulo = "Os valores formam um triângulo";
} else {
  triangulo = "Os valores não formam um triângulo";
}

alert(triangulo);
