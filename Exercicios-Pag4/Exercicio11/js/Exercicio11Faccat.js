let salarioFixo = parseFloat(prompt("Digite o salário fixo: "));
let carrosVendidos = parseInt(prompt("Digite o número de carros vendidos: "));
let comissaoFixa = parseFloat(prompt("Digite a comissão fixa por carro: "));
let valorTotalDasVendas = parseFloat(prompt("Digite o valor total das vendas: "));

let comissaoPorCarros = carrosVendidos * comissaoFixa;
let percentualDeVendas = valorTotalDasVendas * 0.05;

let salarioFinal = salarioFixo + comissaoPorCarros + percentualDeVendas;
alert("O valor do salário final é: "+ salarioFinal)