//Inicializando um array
let carros = new Array()
carros = ['fusca','gol']
let animais  = []
let frutas = ['maçã','uva','banana']
console.log(frutas[1]) //uva

//adicionar ou remover elementos
const numeros = [1, 2, 3]
//adicionar no final
numeros.push(4)
console.log(numeros) // [1,2,3,4]
//remover do final
numeros.pop()
console.log(numeros) // [1,2,3]
//remover do início
numeros.shift()
console.log(numeros) //[2,3]
//adicionar no início
numeros.unshift(0)
console.log(numeros) //[0,2,3]
//--> Iteração e Transformação
const nomes = ['Ana','Rubens','Rui','Carla']
//forEach -> Percorre todos os elementos
nomes.forEach((nome) => console.log(`Olá ${nome}!`))
//=> arrow function / função de seta
//map -> Cria um novo array 'transformado'
const maiusculos = nomes.map((nome) => nome.toUpperCase())
console.log(maiusculos)
console.log(nomes)
//Transformando cada item em maiúsculo com forEach
const marcas = ['bmw','vw','ford']
const marcasMaiusculas = []
//percorrendo cada item
marcas.forEach(item => {
    marcasMaiusculas.push(item.toUpperCase())
})
console.log(marcasMaiusculas)

//filter -> cria um nova array com base em uma condição
const filtrados = nomes.filter(nome => nome.length > 3)
console.log(filtrados)

// --> Redução e ordenação
const valores = [ 10.00, 20.15, 30.99, 40.52, 18.34]
//Reduce -> Reduz o array para um único valor
const soma = valores.reduce((total, valor) => total + valor, 0)
console.log(soma) //120
console.log(valores)
valores.sort((a, b) => a - b)
// a - b retorna em ordem crescente
// b - a retorna em ordem decrescente
//é aplicado a lógica: se a for menor que b, a diferença será
//um número negativo o que faz o a vir antes
console.log(valores)
console.log(valores.reverse()) //inverte a ordem dos elementos
const pessoas = ['Ana','Camila','Zoraide','Zulmira']
console.log(`pessoas original: ${pessoas}`)
console.log(`pessoas com reverse: ${pessoas.reverse()}`)

//Outros métodos úteis em array no JS
const cores = ['vermelho','azul', 'verde']
//includes - Verifica se o elemento existe
console.log(cores.includes('azul')) //true
console.log(cores.includes('roxo')) //false
//indexof - Retorna o índice do elemento
console.log(cores.indexOf('azul')) //1
//join - 'Junta' os elementos, transformando em string
console.log(cores.join(' - ')) //vermelho - azul - verde
//slice - Corta e cria uma cópia parcial
const primeirasCores = cores.slice(0,2) //posição inicial, tamanho
console.log(primeirasCores) //vermelho, azul