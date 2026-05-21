let sBruto = parseFloat(prompt("Digite seu salário"))
let tempo = parseInt(prompt("Digite quantos anos de empresa você tem"))
let bMaior = 0.1
let bMenor = 0.05
let bonus
if(tempo<=5){
    bonus = (sBruto*bMenor)
}
else{
    bonus = (sBruto*bMaior)
}
let sLiquido=(sBruto+bonus)
alert(`O seu salário inicial era ${sBruto} reais, mas com o bonus de ${bonus} reais, o salário foi para R$${(sLiquido)}`)