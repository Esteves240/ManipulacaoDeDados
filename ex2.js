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



// Exercício 2.3: Formatar datas
// Use map para formatar as datas no formato "DD/MM/AAAA"
console.log("Exercício 2.3: Formatar datas");
const datas = [
{ dia: 15, mes: 3, ano: 2024 },
{ dia: 1, mes: 12, ano: 2023 },
{ dia: 25, mes: 6, ano: 2024 }
];

const datasFormatadas = datas.map(data => {
  let dia = data.dia;
  let mes = data.mes;

  if (dia < 10) {
    dia = "0" + dia;
  }

  if (mes < 10) {
    mes = "0" + mes;
  }

  return `${dia}/${mes}/${data.ano}`;
});

console.log(datasFormatadas);



// ============================================================
// TEMA 3: filter() - 2 EXERCÍCIOS
// ============================================================
// Exercício 3.2: Filtrar strings longas
// Filtre apenas as palavras com mais de 5 caracteres
const palavras = ["JavaScript", "HTML", "CSS", "Python", "Java", "C"];

const palavrasLongas = palavras.filter(palavra => palavra.length > 5);

console.log(palavrasLongas)



// Exercício 3.3: Filtrar transações por tipo e valor
// Filtre transações do tipo "débito" com valor maior que 100€
const transacoes = [
{ tipo: "crédito", valor: 500, descricao: "Salário" },
{ tipo: "débito", valor: 150, descricao: "Compras" },
{ tipo: "débito", valor: 50, descricao: "Combustível" },
{ tipo: "débito", valor: 200, descricao: "Renda" }
];

const debitoMaiorCem = transacoes.filter(transacao => transacao.tipo === "débito" && transacao.valor > 100);

console.log(debitoMaiorCem);


// ============================================================
// TEMA 4: find(), some(), every() - 3 EXERCÍCIOS
// ============================================================
// Exercício 4.1: Encontrar utilizador por username
// Use find para encontrar o utilizador com username "admin"
const utilizadores = [
{ id: 1, username: "joao123", role: "user" },
{ id: 2, username: "admin", role: "admin" },
{ id: 3, username: "maria456", role: "user" }
];

const findUsername = utilizadores.find(user => user.username === "admin")

console.log(findUsername)



// Exercício 4.2: Verificar se há produtos esgotados
// Use some para verificar se existe algum produto com stock === 0
console.log("Exercício 4.2: Verificar produtos esgotados");
const estoque = [
{ produto: "Camisa", stock: 10 },
{ produto: "Calça", stock: 5 },
{ produto: "Sapatos", stock: 0 }
];

const produtosSemStock = estoque.some(product=> product.stock === 0);

console.log(produtosSemStock)



// Exercício 4.3: Verificar se todos passaram
// Use every para verificar se todos os alunos têm média >= 9.5
const alunos = [
{ nome: "Ana", media: 15.5 },
{ nome: "Bruno", media: 12.0 },
{ nome: "Carla", media: 18.5 },
{ nome: "Daniel", media: 14.0 }
];

const mediaPositiva = alunos.every(nota=> nota.media >= 9.5)

console.log(mediaPositiva)



// ============================================================
// TEMA 5: reduce() - 3 EXERCÍCIOS
// ============================================================
console.log("--- TEMA 5: reduce() ---\n");
// Exercício 5.1: Calcular média de idades
// Use reduce para calcular a média de idade dos utilizadores
console.log("Exercício 5.1: Média de idades");
const usuarios = [
{ nome: "João", idade: 25 },
{ nome: "Maria", idade: 30 },
{ nome: "Pedro", idade: 28 },
{ nome: "Ana", idade: 22 }
];

const somaIdades = usuarios.reduce((acumulador, pessoa) => {
  return acumulador + pessoa.idade;
}, 0);

const mediaIdades = somaIdades / usuarios.length;

console.log(mediaIdades);