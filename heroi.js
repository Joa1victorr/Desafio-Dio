// Declaração de variáveis 

let nomeHeroi = "Thor";
let quantExperiencia = 200
let nivel; 

// Aqui tentei usar o while mas tive problemas pra implementar, então preferi usar estruturas de decisão.

if (quantExperiencia < 1000) {
    nivel = "Ferro";
} else if (quantExperiencia <= 2000){
    nivel = "Bronze";
} else if (quantExperiencia <= 5000){
    nivel = "Prata";
} else if (quantExperiencia <= 7000){
    nivel = "Ouro";
} else if (quantExperiencia <= 8000){
    nivel = "Platina"
} else if (quantExperiencia <= 9000){
    nivel = "Ascendente"
} else if (quantExperiencia <= 10000){
    nivel = "Imortal"
} else{
    nivel = Radiante
}

console.log("O Herói de nome: " + nomeHeroi + " está no nível: " + nivel);