let produtosLocalStorage = JSON.parse(localStorage.getItem("Produtos")) || []
const formCadastro = document.getElementById("formCadastro")
const listaProdutos = document.getElementById("itens")
const escapar = valor => String(valor).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c])
const moeda = valor => Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

function renderizarProdutos() {
    listaProdutos.innerHTML = produtosLocalStorage.length ? produtosLocalStorage.map((produto, index) => `
        <tr>
            <td class="fw-semibold">${escapar(produto.nome)}</td>
            <td><span>${escapar(produto.categoria)}</span></td>
            <td>${moeda(produto.preco)}</td>
            <td class="text-end">
                <button class="btn btn-outline-success me-1" onclick="editarProduto(${index})">Editar</button>
                <button class="btn btn-outline-danger" onclick="excluirProduto(${index})">Excluir</button>
            </td>
        </tr>
    `).join("") : '<tr><td colspan="4" class="text-center text-secondary py-4">Nenhum produto cadastrado.</td></tr>'
}

// 0 - Colocar tudo isso em um escutador de evento / função
formCadastro.onsubmit = (event) => {
    event.preventDefault()

    const produto = {
        nome: document.getElementById("nome").value.trim(),
        preco: Number(document.getElementById("preco").value),
        categoria: document.getElementById("categoria").value.trim()
    }

    if (!produtosLocalStorage) {
        produtosLocalStorage = []
    }
    // 4 - usar o .push para colocar os valores nesse json
    if (isEditando !== null) {
        const produtoAtual = produtosLocalStorage[isEditandoEditando]
        produto.id = produtoAtual.id
        produtosLocalStorage[isEditando] = produto
    } else {
        produto.id = Date.now()
        produtosLocalStorage.push(produto)
    } 

    localStorage.setItem("Produtos", JSON.stringify(produtosLocalStorage))
    isEditando = null
    formCadastro.reset()
    renderizarProdutos()   
}
formCadastro.onreset = () => { indiceEditando = null }

function excluirProduto(index) {
    if (!confirm("Deseja excluir este produto?")) return
    produtosLocalStorage.splice(index, 1)
    localStorage.setItem("Produtos", JSON.stringify(produtosLocalStorage))
    renderizarProdutos()
}

let isEditando = null
function editarProduto(index){
   const produto = produtosLocalStorage[index]
    document.getElementById("nome").value = produto.nome
    document.getElementById("preco").value = produto.preco
    document.getElementById("categoria").value = produto.categoria

    indiceEditando = index

    formCadastro.scrollIntoView({ behavior: "smooth", block: "center" })
    renderizarProdutos() 
}

renderizarProdutos()