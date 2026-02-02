const inventario = [
{ id: 1, nome: "Teclado Mecânico RGB", preco: 85, categoria: ["Informática", "Periféricos"], emStock: true },
{ id: 2, nome: "Frigideira a Ar (Air Fryer)", preco: 110, categoria: ["Eletrodomésticos", "Cozinha"], emStock: true },
{ id: 3, nome: "Cadeira de Escritório Ergonómica", preco: 180, categoria: ["Escritório", "Mobiliário"], emStock: false },
{ id: 4, nome: "Ecrã Curvo 27' 144Hz", preco: 250, categoria: ["Informática", "Ecrãs"], emStock: true },
{ id: 5, nome: "Máquina de Café de Cápsulas", preco: 75, categoria: ["Eletrodomésticos", "Cozinha"], emStock: true },
{ id: 6, nome: "Caderno Inteligente A5", preco: 30, categoria: ["Escritório", "Papelaria"], emStock: true },
{ id: 7, nome: "Trotinete Elétrica", preco: 450, categoria: ["Lazer", "Mobilidade"], emStock: false },
{ id: 8, nome: "Rato Sem Fios Vertical", preco: 55, categoria: ["Informática", "Periféricos"], emStock: true }
];

//- filter para achar produtos em stock;
// function produtosEmStock() {
//   return inventario.filter(produto => produto.emStock === true);
// }
// console.log(produtosEmStock());


//- filter para achar produtos em stock e com preços abaixo de 100 euros;
// function produtosEmStockPrecoMenorCem() {
//   return inventario.filter(produto => produto.emStock === true && produto.preco < 100);
// }
// console.log(produtosEmStockPrecoMenorCem());


//- Utilize o some para identificar se possui algum elemento sem estoque e em seguida liste quais;
// function produtosSemStock(){
//     const semStock = inventario.some(produto => produto.emStock === false);
//     const semStockLista = inventario.filter(produto => produto.emStock === false);
//     return {semStock, semStockLista}
// }
// console.log(produtosSemStock())


//- map para criar lista de preços com IVA (para facilitar considere que todos os produtos pagam 23% de IVA);
// function precosIVA() {
//   return inventario.map(produto => {const precoComIVA = (produto.preco * 1.23).toFixed(2);
//     return { nome: produto.nome, precoComIVA: precoComIVA };
//   });
// }
// console.log(precosIVA())

//- reduce para calcular o valor total do inventário.
function totalInventario(){
    return inventario.reduce((total, produto) => total + produto.preco, 0);
}

console.log(totalInventario());