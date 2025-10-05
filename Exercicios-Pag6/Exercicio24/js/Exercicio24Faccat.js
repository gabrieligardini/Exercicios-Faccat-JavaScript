let salario_fixo = parseFloat(prompt("Digite o valor do seu salário fixo: "))
let valor_total_vendas = parseFloat(prompt("Digite o valor das suas vendas: "))
let comissao3, comissao5, valor_acima1500, salario_total

if (valor_total_vendas <= 1500) {
    comissao3 = valor_total_vendas * 0.03;
    salario_total = salario_fixo + comissao3;
    alert("O valor do seu salário com comissão é de: R$ " + salario_total)
}else { 
    comissao3 = 1500 * 0.03;
    valor_acima1500 = valor_total_vendas - 1500;
    comissao5 = valor_acima1500 * 0.05;
    salario_total = salario_fixo + comissao3 + comissao5;
    alert("O valor do seu salário com comissão é de: R$ " + salario_total)
}