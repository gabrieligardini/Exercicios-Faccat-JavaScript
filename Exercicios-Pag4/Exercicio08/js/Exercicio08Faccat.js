let totalEleitores = parseInt(prompt("Digite a quantidade total de eleitores: "))
let votosNulos = parseInt(prompt("Digite a quantidade total de votos nulos: "))
let votosBrancos = parseInt(prompt("Digite a quantidade total de votos brancos: "))
let votosValidos = parseInt(prompt("Digite a quantidade total de votos válidos: "))
let percentualVotosNulos = totalEleitores / votosNulos
let percentualVotosBrancos = totalEleitores / votosBrancos
let percentualVotosValidos = totalEleitores / votosValidos
alert(`O total do percentual de
     Votos nulos : ${percentualVotosNulos}
     Votos brancos: ${percentualVotosBrancos}
     Votos Válidos:${percentualVotosValidos}`)