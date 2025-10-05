let ano = parseFloat(prompt("Digite quantos anos você possui: "))
let mes = parseFloat(prompt("Digite a quantos meses foi o seu aniversário: "))
let dias = parseFloat(prompt("Digite a quantos dias foi o seu ultimo mesversário: "))
let idadeEmDias = ano*365 + mes*30 + dias
alert("A sua idade em dias é: " + idadeEmDias)