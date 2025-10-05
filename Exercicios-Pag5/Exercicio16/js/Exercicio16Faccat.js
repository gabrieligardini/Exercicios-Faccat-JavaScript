let qntdMaca = parseFloat(prompt("Digite a quantidade de maças compradas: "))
let valorCompra

if (qntdMaca < 12) {
    valorCompra = 1.30 * qntdMaca
} else {
    valorCompra = 1.00 * qntdMaca
}
alert("O valor de sua compra foi de: " + valorCompra)