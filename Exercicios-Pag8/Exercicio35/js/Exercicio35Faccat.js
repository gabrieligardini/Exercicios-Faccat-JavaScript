let litros = parseFloat(prompt("Numero de litros vendidos:"));
let tipo = prompt("Tipo de combustível (A-álcool, G-gasolina):").toUpperCase();

let valorAlcool = 2.9;
let valorGasolina = 3.3;

let precoLitro;
let descontoPorcentagem;

if (tipo === "A" || tipo === "alcool") {
  precoLitro = valorAlcool;
  if (litros <= 20) {
    descontoPorcentagem = 3;
  } else {
    descontoPorcentagem = 5;
  }
} else if (tipo === "G" || tipo === "gasolina") {
  precoLitro = valorGasolina;
  if (litros <= 20) {
    descontoPorcentagem = 4;
  } else {
    descontoPorcentagem = 6;
  }
}

let valorBruto = litros * precoLitro;
let valorDesconto = valorBruto * (descontoPorcentagem / 100);
let valorFinal = valorBruto - valorDesconto;

alert("Valor final a pagar: R$ " + valorFinal.toFixed(2));
