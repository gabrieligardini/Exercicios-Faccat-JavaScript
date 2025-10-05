let nome = prompt("Digite seu nome: ")
let altura = parseFloat(prompt("Digite sua altura (em metros): "))
let sexo = prompt("Digite seu sexo (M ou F): ")
let peso_ideal

if (sexo == "M") {
    peso_ideal = (72.7 * altura) - 58
} else if (sexo == "F") {
    peso_ideal = (62.1 * altura) - 44.7
} else {
    alert("Sexo inválido! Digite M ou F.")
}
if (sexo == "M" || sexo == "F") {

    alert("Olá " + nome + " seu peso ideal é: " + peso_ideal + " KG ")
}