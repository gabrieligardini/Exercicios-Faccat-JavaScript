let anoAtual = parseInt(prompt("Digite o ano atual: "))
let anoNascimento = parseInt(prompt("Digite seu ano de nascimento: "))
let idade = (anoAtual - anoNascimento)

if (idade >= 16){
    alert("Você está apto a votar este ano.")
} else {
    alert("Você está inapto a votar este ano.")
}