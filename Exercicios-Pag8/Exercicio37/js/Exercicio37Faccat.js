let kgMorangos = parseFloat(prompt("Digite a quantidade de morangos (kg):"));
let kgMacas = parseFloat(prompt("Digite a quantidade de maçãs (kg):"));

let precoMorango, precoMaca;

if (kgMorangos <= 5) {
  precoMorango = 2.5;
} else {
  precoMorango = 2.2;
}

if (kgMacas <= 5) {
  precoMaca = 1.8;
} else {
  precoMaca = 1.5;
}

let valorMorangos = kgMorangos * precoMorango;
let valorMacas = kgMacas * precoMaca;
let valorTotal = valorMorangos + valorMacas;

let pesoTotal = kgMorangos + kgMacas;

if (pesoTotal > 8 || valorTotal > 25) {
  valorTotal = valorTotal - valorTotal * 0.1;
}

alert("Valor a ser pago: R$" + valorTotal.toFixed(2));
