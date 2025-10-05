let produto = prompt("Descrição do produto:");
let quantidade = parseInt(prompt("Quantidade adquirida:"));
let precoUnitario = parseFloat(prompt("Preço unitário:"));

let total = quantidade * precoUnitario;

let desconto;

if (quantidade <= 5) {
  desconto = total * 0.02;
} else if (quantidade <= 10) {
  desconto = total * 0.03;
} else {
  desconto = total * 0.05;
}

let totalAPagar = total - desconto;

alert(
  "Produto: " +
    produto +
    "\nTotal: R$ " +
    total.toFixed(2) +
    "\nDesconto: R$ " +
    desconto.toFixed(2) +
    "\nTotal a pagar: R$ " +
    totalAPagar.toFixed(2)
);
