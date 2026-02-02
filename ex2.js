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

console.log(nomesCompletos());


// Exercício 2.2: Aplicar IVA aos preços
// Use map para adicionar 23% de IVA a cada preço
// Retorne objetos com precoSemIVA e precoComIVA
const precosSemIVA = [100, 250, 50, 1200];

function precosCSIVA() {
  return precosSemIVA.map(function(precoSemIVA) {
    const precoComIVA = (precoSemIVA * 1.23).toFixed(2);
    return { precosSemIVA: precoSemIVA, precoComIVA: precoComIVA };
  });
}
console.log(precosCSIVA())