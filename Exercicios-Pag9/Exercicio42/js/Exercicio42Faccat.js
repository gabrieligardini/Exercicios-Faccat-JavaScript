let codigoEmpregado = parseInt(prompt("Código do funcionário:"));
let anoNascimento = parseInt(prompt("Ano de seu nascimento no formato: YYYY:"));
let anoRegistrado = parseInt(
  prompt("Ano que ele foi registrado na empresa, no formato: YYYY")
);
let anoAtual = 2025;

let idade = anoAtual - anoNascimento;
let tempoDeTrabalho = anoAtual - anoRegistrado;

let aptoAposentadoria = "Não requerer";

if (
  idade >= 65 ||
  tempoDeTrabalho >= 30 ||
  (idade >= 60 && tempoDeTrabalho >= 25)
) {
  aptoAposentadoria = "Requerer aposentadoria";
}

alert(
  "Funcionário: " +
    codigoEmpregado +
    "\n Idade: " +
    idade +
    "\n Tempo de Trabalho: " +
    tempoDeTrabalho +
    "\n Aposentadoria: " +
    aptoAposentadoria
);
