let soma = 0
for(let i=1;i<=5;i++){
    let producao = parseInt(prompt(`Quantas peças foram produzidas no dia ${i}`))
    soma = soma+producao
}
media=soma/5
alert(`A média de peças produzidas na semana foi ${media}`)