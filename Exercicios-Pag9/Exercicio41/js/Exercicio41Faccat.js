let nota1 = parseFloat(prompt("Primeira nota do aluno:"));
let nota2 = parseFloat(prompt("Segunda nota do aluno:"));
let nota3 = parseFloat(prompt("Terceira nota do aluno:"));
let mediaExercicios = parseFloat(prompt("Média dos exercícios:"));

let conceito;
let mediaAproveitada = (nota1 + nota2 * 2 + nota3 * 3 + mediaExercicios) / 7;

if (mediaAproveitada >= 9) {
  conceito = "A";
} else if (mediaAproveitada >= 7.5 && mediaAproveitada < 9) {
  conceito = "B";
} else if (mediaAproveitada >= 6 && mediaAproveitada < 7.5) {
  conceito = "C";
} else {
  conceito = "D";
}

alert(
  "A média aproveitada do aluno foi: " +
    mediaAproveitada.toFixed(2) +
    " e seu conceito ficou em: " +
    conceito
);
