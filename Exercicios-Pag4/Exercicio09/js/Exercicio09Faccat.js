let salarioAtual = parseFloat(prompt("Digite o valor do seu salário atual: "))
let percentualReajuste = parseFloat(prompt("Digite o valor do percentual de reajuste: "))
let novoSalario = (salarioAtual / percentualReajuste)  + salarioAtual 
alert ("O valor do seu novo salário é: " + novoSalario)