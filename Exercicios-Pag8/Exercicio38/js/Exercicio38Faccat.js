let codigo = parseInt(prompt("Escreva a o seu código de usuário:"));
let senha = parseInt(prompt("Escreva a sua senha de números:"));

let codigoArmazoneado = 1234;
let senhaArmazenada = 9999;

let mensagem;

if (codigo !== codigoArmazoneado) {
  mensagem = "Usuário inválido!";
} else if (senha !== senhaArmazenada) {
  mensagem = "Senha incorreta!";
} else {
  mensagem = "Acesso Permitido!";
}

alert(mensagem);
