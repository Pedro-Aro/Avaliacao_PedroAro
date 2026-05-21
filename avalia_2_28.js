let idade = parseInt(prompt("Digite sua idade:"));
let certificacao = prompt("Você possui certificação de técnica de segurança? (Responda com S(sim) ou N(não)").toUpperCase();
let contagem = 0;
if(idade>=18){
    alert(`Você possui a idade certa para o acesso`)
    contagem++
}
else{
    alert(`Você possui menos de 18 anos`)
}
if(certificacao=="S"){
    alert(`Você possui a certificação para ter o acesso`)
    contagem++
}
else{
    alert(`Você não possui a certificação para o acesso`)
}
if(contagem==2){
    alert("Acesso Concedido!")
}
else{
    alert("Acesso Negado!")
}

