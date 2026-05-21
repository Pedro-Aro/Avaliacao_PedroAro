
for(let i=1; i>0; i++){
    let temperatura=parseInt(prompt("Digite a temperatura do forno:"))
    if(temperatura>=180){
        i=-9999
    }
}
alert(`Temperatura estável de operação atingida. Iniciar processo químico.`)