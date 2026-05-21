let nome = prompt('Escreva o nome do insumo industrial:')
let quantidade = parseInt(prompt(`Escreva a quantidade de ${nome}:`))
let qMinima = parseInt(prompt(`Escreva a quantidade mínima que o estoque deve possuir.`))
alert(`A equipe de suprimentos comprará ${(quantidade-qMinima)} ${nome}, deixando com o estoque mínimo`)

