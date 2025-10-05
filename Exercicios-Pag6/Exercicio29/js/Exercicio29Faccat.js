let numero1 = parseFloat(prompt("Digite o primeiro número:"));
let numero2 = parseFloat(prompt("Digite o segundo número:"));
let numero3 = parseFloat(prompt("Digite o terceiro número:"));

let soma_maiores;

if (numero1 < numero2 && numero1 < numero3) {
    soma_maiores = numero2 + numero3;
} else if (numero2 < numero1 && numero2 < numero3) {
    soma_maiores = numero1 + numero3;
} else {
    soma_maiores = numero1 + numero2;
}

alert("A soma dos dois maiores números é: " + soma_maiores);
