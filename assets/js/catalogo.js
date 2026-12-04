// array de objeto

const produtos = [
    {
        nome: "Arroz 5kg",
        preco: 25.90,
        categoria: "Mercearia"
    },
    { 
        nome: "Nuget",
        preco: 24,
        categoria: "Frios"
    },
    { 
        nome: "Leite 1L",
        preco: 8,
        categoria: "Laticinio"
    }
]

// 1 - Adicionar 3 produtos no final do arry usando .push()

produtos.push({
    nome: "Cup Noodles",
    preco: 6.40,
    categoria: "Mercearia"
},
{
    nome: "Diamante Negro chocolate 50g",
    preco: 5.50,
    categoria: "Laticinio"
},
{
    nome: "Feijao 1kg",
    preco: 15,
    categoria: "Mercearia"
})

console.log(produtos.map(produto => produto.nome));


// 2 - Usar o .find() para achar o produto mais barato

const menorPrecoNum = Math.min(...produtos.map(p => p.preco));
console.log(produtos.find(p => p.preco === menorPrecoNum));


// 3 - Usar o .find() para achar algum produto pelo nome

const nome = produtos.map(p => p.nome);
console.log(produtos.find(p => p.nome == "Feijao 1kg"));

// 4 - Usar o .reduce() para fazer a soma dos preços

// 5 - Salvar um dado no localStorage e ler o mesmo