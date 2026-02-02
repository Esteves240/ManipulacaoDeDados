// ============================================================
// TEMA 2: map() - 3 EXERCÍCIOS
// ============================================================
// Exercício 2.1: Criar lista de nomes completos
// Use map para criar um array com nomes completos (nome + apelido)

console.log("Exercício 2.1: Nomes completos");
const pessoas = [
{ nome: "João", apelido: "Silva" },
{ nome: "Maria", apelido: "Santos" },
{ nome: "Pedro", apelido: "Costa" }
];

function nomesCompletos() {
  return pessoas.map(function(pessoa) {
    return pessoa.nome + " " + pessoa.apelido;
  })
}

console.log(nomesCompletos())