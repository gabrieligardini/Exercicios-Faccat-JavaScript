let valor1 = parseInt(prompt("Digite um número: "))
let valor2 = parseInt(prompt("Digite outro número: "))

if (valor1 > valor2) {
    alert("O valor maior é: " + valor1)
} else if (valor2 > valor1) {
     alert("O valor maior é: " + valor2)
} else {
    alert("Os valores digitados são iguais")
}