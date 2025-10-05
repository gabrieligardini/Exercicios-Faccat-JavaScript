let inicio_jogo = parseInt(prompt("Digite a hora do inicio do jogo: "))
let termino_jogo = parseInt(prompt("Digite a hora do término do jogo: "))
let tempo_duracao

if (inicio_jogo < termino_jogo) {
    tempo_duracao = termino_jogo - inicio_jogo
} else if (inicio_jogo > termino_jogo) {
    tempo_duracao = (24 - inicio_jogo) + termino_jogo
} else {
    tempo_duracao = 24
}
alert("O tempo de duração do jogo foi: " + tempo_duracao)