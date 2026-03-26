// let nome = prompt("Digite o seu nome: ");

// if (nome === null || nome == " "){
//     nome = "Laura"
// }

// console.log("Bem vindo")
// console.log(`ola ${nome}`)

// let idade = parseInt(prompt("Digite a sua idade: "))

// alert(`Voce terá ${idade + 25} daqui a 25 anos`)

let numero1 = parseInt(prompt("Digite um número:"))
let numero2 = parseInt(prompt("Digite outro número:"))

if (Number.isNaN(numero1)){
    console.log("simm")
}
else{
    console.log("naoo")
}

let soma = numero1 + numero2
let multiplicacao = numero1 * numero2

alert(`A soma de ${numero1} e ${numero2} é igual a ${soma}`)
alert(`O produto de ${numero1} e ${numero2} é igual a ${multiplicacao}`)