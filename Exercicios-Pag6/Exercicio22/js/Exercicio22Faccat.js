let horas_trabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas: "))
let salario_por_hora = parseFloat(prompt("Digite o salário por horas trabalhadas: "))
let horas_extras
let salario_total

if (horas_trabalhadas <= 160) {
    salario_total = horas_trabalhadas * salario_por_hora
    alert("Você trabalhou " + horas_trabalhadas + " horas. \n" + "Não houve horas extras. \n" + "Salário total: R$ " + salario_total)
} else {
    horas_extras = (horas_trabalhadas - 160)
    salario_total = (160 * salario_por_hora) + (horas_extras * (salario_por_hora * 1.5))
    alert("Você trabalhou " + horas_trabalhadas + " horas. \n" + "Horas extras: " + horas_extras + "\n" + "Salário total (com extras): R$ " + salario_total)
}
