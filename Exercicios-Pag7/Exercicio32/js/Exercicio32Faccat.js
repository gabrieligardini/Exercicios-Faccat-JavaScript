let time1 = prompt("Digite o nome do primeiro time:");
let gols1 = parseInt(prompt("Digite o número de gols do primeiro time:"));

let time2 = prompt("Digite o nome do segundo time:");
let gols2 = parseInt(prompt("Digite o número de gols do segundo time:"));

let vencedor;

if (gols1 > gols2) {
  vencedor = "Vencedor: " + time1;
} else if (gols2 > gols1) {
  vencedor = "Vencedor: " + time2;
} else {
  vencedor = "EMPATE";
}

alert(vencedor);
