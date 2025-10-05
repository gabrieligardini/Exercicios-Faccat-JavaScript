let numero_conta = parseInt(prompt("Digite o número de sua conta: "))
let saldo = parseFloat(prompt("Digite o valor do seu saldo antes das operações: "))
let debito_conta = parseFloat(prompt("Digite o valor dos débitos que foram retirados de sua conta: "))
let credito_conta = parseFloat(prompt("Digite o valor de créditos que foram depositadora em sua conta: "))
let saldo_atual = saldo - debito_conta + credito_conta

if (saldo_atual >= 0) {
    alert("O seu saldo é: R$" + saldo_atual + " e está POSITIVO")
} else {
    alert("Seu saldo é: R$" + saldo_atual + " e está NEGATIVO")
}