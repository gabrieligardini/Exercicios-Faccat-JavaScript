let qntd_atual = parseInt(prompt("Digite a quantidade atual do produto no estoque: "))
let qntd_maxima = parseInt(prompt("Digite a quantidade máxima do produto permitida no estoque: "))
let qntd_minima = parseInt(prompt("Digite a quantidade minima do produto permitida no estoque: "))
let media = (qntd_maxima + qntd_minima) / 2

if (qntd_atual >= media) {
    alert("Seu saldo atual está acima da média: " + media + " e não é necessário efetuar compra.")
} else {
    alert("Seu saldo atual está abaixo da média: " + media + " e é necessário efetuar compra.")
}