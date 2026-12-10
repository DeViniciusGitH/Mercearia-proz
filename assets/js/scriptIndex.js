const produtos = JSON.parse(localStorage.getItem("Produtos")) || [];
const listaProdutos = document.getElementById("lista-produtos");
const moeda = valor => Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || []
// 1. Preenche o select de categorias automaticamente sem repetir nomes
function escreveNaTela(produtos) {
    listaProdutos.innerHTML = produtos.length ? produtos.map((produto) => `
    <div class="col-12 col-sm-6 col-md-4 col-lg-4 my-3">
        <article class="bg-dark text-light p-3 card h-100">
            <div class="card-body">
                <h3 class="card-title">${produto.nome}</h3>
                <p class="card-text">${moeda(produto.preco)}</p>
                <p class="card-text badge rounded-pill bg-light-subtle text-dark">${produto.categoria}</p>
            </div>
            <button class="btn btn-outline-warning m-2" onclick="adicionarAoCarrinho(${produto.id})" >Adicionar ao Carrinho</button>
            <button id="btn-favorito" class="btn ${favoritos.includes(produto.id) ? 'btn-danger' : 'btn-outline-danger'}
             m-2" onclick="favoritarProduto(${produto.id})">${favoritos.includes(produto.id) ? 'Favoritado' : 'Favorito'}</button>
        </article>
    </div>
    `).join("") : '<div class="col-12"><div class="empty-state">Nenhum produto cadastrado ainda.</div></div>'
}
escreveNaTela(produtos)

const btnFavorito = document.getElementById("btn-favorito")
const filtroCategoria = document.getElementById("filtro-categoria")

const categorias = produtos.map((produto) => produto.categoria)
const categoriasUnicas = [...new Set(categorias)]

filtroCategoria.innerHTML += categoriasUnicas.map(categoria => `
    <option>${categoria}</option>
`).join("")

// 2. Função que filtra, ordena e desenha os cards originais na tela

filtroCategoria.addEventListener("change", () =>{
    const categoriaSelecionada = filtroCategoria.value
    let produtosFiltrados = []

    if (categoriaSelecionada == "todas") {
        produtosFiltrados = produtos
    } else {
        produtosFiltrados = produtos.filter((produto) => 
            produto.categoria == categoriaSelecionada
        )
    }
    console.log(produtosFiltrados)
    escreveNaTela(produtosFiltrados)
})

function desenhaCarrinho() {
    let linhas = ""
    let unidades = 0
    let totalCentavos = 0

    for (let index = 0; index < carrinho.length; index++) {
        const item = carrinho[index];
        unidades += item.quantidade
        const precoCentavos = Math.round(item.preco * 100)
        totalCentavos += precoCentavos * item.quantidade

        linhas += `
            <div>
                <strong>${item.nome}</strong>
                <div>${item.quantidade} x ${moeda(item.preco)}</div>
                <button class="btn btn-outline-success" onclick='adicionarAoCarrinho(${item.id})'>+</button>
                <button class="btn btn-outline-secondary" onclick='retirarDoCarrinho(${item.id})'>-</button>
                <button class="btn btn-outline-danger" onclick='apagarDoCarrinho(${item.id})'>x</button>
            </div>
        `
    }

    document.getElementById("itens-carrinho").innerHTML = linhas
    document.getElementById("contador-carrinho").innerHTML = unidades
    document.getElementById("total-carrinho").innerHTML = moeda(totalCentavos / 100)
    
}

const carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

function adicionarAoCarrinho(id) {
    // 1 - Pegar o produto da lista principal
    const produto = produtos.find(produto => produto.id === id)
    console.log(produto)
    // 2 - Verificar se ja tem no carrinho
    const item = carrinho.find(produto => produto.id == id)
    if(item) {
        // Se tiver aumenta a quantidade
        item.quantidade++
    } else {
        // Se não tiver Adiciona com quantidade 1
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        })
    }

    // 3 - Salvar no localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    console.table(carrinho)
    desenhaCarrinho()
}

function retirarDoCarrinho(id) {
    const index = carrinho.findIndex(item => item.id == id)
    const item = carrinho[index]

    if (item.quantidade > 1) {
        item.quantidade--
    } else {
        carrinho.splice(index, 1)
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    desenhaCarrinho()
}

function apagarDoCarrinho(id) {
    const index = carrinho.findIndex(item => item.id == id)

    carrinho.splice(index, 1)

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    desenhaCarrinho()
}


function favoritarProduto(id) {
    if(favoritos.includes(id)) {
        favoritos = favoritos.filter(itemId => itemId !== id)
    } else {
        favoritos.push(id)
    }
    localStorage.setItem("favoritos", JSON.stringify(favoritos))
    console.table(favoritos)
    escreveNaTela(produtos)
}

desenhaCarrinho()

const btnCarrinho = document.getElementById("btn-carrinho")
const carrinhoLateral = document.getElementById("meu-carrinho")

btnCarrinho.addEventListener("click", () =>{
    carrinhoLateral.hidden = !carrinhoLateral.hidden
})    
