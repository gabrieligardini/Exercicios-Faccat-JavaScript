let homem1 = parseInt(prompt("Idade do primeiro homem:"));
let homem2 = parseInt(prompt("Idade do segundo homem:"));
let mulher1 = parseInt(prompt("Idade da primeira mulher:"));
let mulher2 = parseInt(prompt("Idade da segunda mulher:"));

let homemMaisVelho, homemMaisNovo;
let mulherMaisVelha, mulherMaisNova;

if (homem1 > homem2) {
  homemMaisVelho = homem1;
  homemMaisNovo = homem2;
} else {
  homemMaisVelho = homem2;
  homemMaisNovo = homem1;
}

if (mulher1 > mulher2) {
  mulherMaisVelha = mulher1;
  mulherMaisNova = mulher2;
} else {
  mulherMaisVelha = mulher2;
  mulherMaisNova = mulher1;
}

let soma = homemMaisVelho + mulherMaisNova;
let produto = homemMaisNovo * mulherMaisVelha;

alert("Soma do homem mais velho + mulher mais nova = " + soma);
alert("Produto do homem mais novo × mulher mais velha = " + produto);
