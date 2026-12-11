

const CHAVE_ARMAZENAMENTO = "listaCompras";

let itens = [];

function salvarItens() {
    try {
        const dados = JSON.stringify(itens);
        localStorage.setItem(CHAVE_ARMAZENAMENTO, dados);
    } catch (erro) {
        alert("Não foi possível salvar a lista no navegador.");
        console.error("Erro ao salvar os itens:", erro);
    }
}

function carregarItens() {
    try {
        const dados = localStorage.getItem(CHAVE_ARMAZENAMENTO);

        if (dados === null) {
            itens = [];
            return;
        }

        const dadosConvertidos = JSON.parse(dados);

        const dadosValidos = Array.isArray(dadosConvertidos) &&
            dadosConvertidos.every((item) => {
                return (
                    item !== null &&
                    typeof item === "object" &&
                    (typeof item.id === "string" ||
                     typeof item.id === "number") &&
                    typeof item.nome === "string" &&
                    typeof item.comprado === "boolean"
                );
            });

        if (!dadosValidos) {
            throw new Error("Estrutura dos dados inválida.");
        }

        itens = dadosConvertidos;

    } catch (erro) {
        itens = [];

        alert("Não foi possível recuperar a lista. Os dados armazenados são inválidos.");
        console.error("Erro ao carregar os itens:", erro);
    }
}

// Adiciona um novo item
function adicionarItem(evento) {
    evento.preventDefault();

    const campoNome = document.getElementById("nome-item");
    const nome = campoNome.value.trim();

    if (nome === "") {
        alert("Digite o nome de um item válido.");
        campoNome.focus();
        return;
    }

    const novoItem = {
        id: crypto.randomUUID(),
        nome: nome,
        comprado: false
    };

    itens.push(novoItem);

    salvarItens();
    renderizarLista();

    campoNome.value = "";
    campoNome.focus();
}

// Marca ou desmarca um item como comprado
function alternarCompra(id) {
    const item = itens.find((item) => item.id === id);

    if (!item) {
        return;
    }

    item.comprado = !item.comprado;

    salvarItens();
    renderizarLista();
}

// Exclui um item da lista
function excluirItem(id) {
    itens = itens.filter((item) => item.id !== id);

    salvarItens();
    renderizarLista();
}

// Exibe os itens na página
function renderizarLista() {
    const lista = document.getElementById("lista-itens");
    const mensagemVazia = document.getElementById("mensagem-vazia");

    lista.innerHTML = "";

    if (itens.length === 0) {
        mensagemVazia.style.display = "block";
        return;
    }

    mensagemVazia.style.display = "none";

    itens.forEach((item) => {
        const elemento = document.createElement("li");

        const nome = document.createElement("span");
        nome.textContent = item.nome;

        if (item.comprado) {
            nome.classList.add("item-comprado");
        }

        // Controle de compra
        const controleCompra = document.createElement("input");
        controleCompra.type = "checkbox";
        controleCompra.checked = item.comprado;
        controleCompra.setAttribute(
            "aria-label",
            `Marcar ${item.nome} como comprado`
        );

        controleCompra.addEventListener("change", () => {
            alternarCompra(item.id);
        });

        // Botão de exclusão
        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("botao-excluir");
        botaoExcluir.setAttribute(
            "aria-label",
            `Excluir ${item.nome}`
        );

        botaoExcluir.addEventListener("click", () => {
            excluirItem(item.id);
        });

        elemento.appendChild(controleCompra);
        elemento.appendChild(nome);
        elemento.appendChild(botaoExcluir);

        lista.appendChild(elemento);
    });
}

// Captura o envio do formulário
const formulario = document.getElementById("form-item");
formulario.addEventListener("submit", adicionarItem);

// Inicializa a aplicação
carregarItens();
renderizarLista();
