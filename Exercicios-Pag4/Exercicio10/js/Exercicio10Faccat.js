let custoFabrica = parseFloat(prompt("Digite o valor custo de fabrica: "))
let valorDistribuidor = custoFabrica * (28/100)
let valorImposto = custoFabrica * (45/100)
let valorConsumidor = custoFabrica + valorDistribuidor + valorImposto
alert ("O custo final do consumidor será de: " + valorConsumidor)