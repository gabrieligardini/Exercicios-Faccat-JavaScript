let nota1 = parseFloat(prompt("Digite sua primeira nota: "))
let nota2 = parseFloat(prompt("Digite sua segunda nota: "))
let media = (nota1 + nota2) / 2

if (media >= 6){
    alert("A sua média foi de: " + media + " Você foi aprovado!")
} else {
    alert("A sua média foi de: " + media + " Você foi reprovado!")
}