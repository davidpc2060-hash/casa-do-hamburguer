/* ========================================= */
/* CASA DO HAMBÚRGUER */
/* SCRIPT COMPLETO */
/* ========================================= */

/* ========================================= */
/* ARRAY QUE ARMAZENA OS PRODUTOS */
/* ========================================= */

let carrinho = [];

/* ========================================= */
/* SELETORES */
/* ========================================= */

const btnCarrinho =
    document.getElementById("btnCarrinho");

const modalCarrinho =
    document.getElementById("modalCarrinho");

const fecharModal =
    document.getElementById("fecharModal");

const itensCarrinho =
    document.getElementById("itensCarrinho");

const totalPedido =
    document.getElementById("totalPedido");

const contadorCarrinho =
    document.getElementById("contadorCarrinho");

const finalizarPedido =
    document.getElementById("finalizarPedido");

/* ========================================= */
/* ABRIR CARRINHO */
/* ========================================= */

btnCarrinho.addEventListener("click", () => {

    modalCarrinho.style.display = "block";

    atualizarCarrinho();

});

/* ========================================= */
/* FECHAR CARRINHO */
/* ========================================= */

fecharModal.addEventListener("click", () => {

    modalCarrinho.style.display = "none";

});

/* ========================================= */
/* FECHAR AO CLICAR FORA */
/* ========================================= */

window.addEventListener("click", (e) => {

    if (e.target === modalCarrinho) {

        modalCarrinho.style.display = "none";

    }

});

/* ========================================= */
/* ADICIONAR PRODUTO */
/* ========================================= */

function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    contadorCarrinho.textContent =
        carrinho.length;

    atualizarCarrinho();

    alert(nome + " adicionado ao carrinho!");

}

/* ========================================= */
/* REMOVER PRODUTO */
/* ========================================= */

function removerItem(indice) {

    carrinho.splice(indice, 1);

    contadorCarrinho.textContent =
        carrinho.length;

    atualizarCarrinho();

}

/* ========================================= */
/* ATUALIZAR CARRINHO */
/* ========================================= */

function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, indice) => {

        total += produto.preco;

        itensCarrinho.innerHTML += `
        
        <div class="itemCarrinho">

            <div>

                <strong>${produto.nome}</strong>

                <br>

                R$ ${produto.preco.toFixed(2)}

            </div>

            <button
                onclick="removerItem(${indice})"
                style="
                background:red;
                color:white;
                border:none;
                padding:8px;
                border-radius:8px;
                cursor:pointer;
                ">
                X
            </button>

        </div>
        
        `;

    });

    totalPedido.innerHTML =
        "Total: R$ " +
        total.toFixed(2);

}

/* ========================================= */
/* FINALIZAR PEDIDO */
/* ========================================= */

finalizarPedido.addEventListener("click", () => {

    /* ===================================== */
    /* CAMPOS */
    /* ===================================== */

    const nome =
        document.getElementById("nome").value;

    const telefone =
        document.getElementById("telefone").value;

    const endereco =
        document.getElementById("endereco").value;

    const referencia =
        document.getElementById("referencia").value;

    const pagamento =
        document.getElementById("pagamento").value;

    const tipoPedido =
        document.getElementById("tipoPedido").value;

    /* ===================================== */
    /* VALIDAÇÃO */
    /* ===================================== */

    if (nome === "") {

        alert("Digite seu nome.");

        return;

    }

    if (telefone === "") {

        alert("Digite seu telefone.");

        return;

    }

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio.");

        return;

    }

    /* ===================================== */
    /* SOMA DOS PRODUTOS */
    /* ===================================== */

    let total = 0;

    carrinho.forEach(produto => {

        total += produto.preco;

    });

    /* ===================================== */
    /* TAXA DE ENTREGA */
    /* ===================================== */

    let taxaEntrega = 0;

    if (tipoPedido === "entrega") {

        taxaEntrega = 5;

        total += taxaEntrega;

    }

    /* ===================================== */
    /* LISTA DE PRODUTOS */
    /* ===================================== */

    let listaProdutos = "";

    carrinho.forEach(produto => {

        listaProdutos +=
            "• " +
            produto.nome +
            " - R$ " +
            produto.preco.toFixed(2) +
            "%0A";

    });

    /* ===================================== */
    /* MENSAGEM WHATSAPP */
    /* ===================================== */

    let mensagem =
        "🍔 *NOVO PEDIDO - CASA DO HAMBÚRGUER*%0A%0A" +

        "👤 Nome: " +
        nome +
        "%0A" +

        "📞 Telefone: " +
        telefone +
        "%0A%0A" +

        "📋 ITENS:%0A" +
        listaProdutos +
        "%0A" +

        "🚚 Tipo: " +
        tipoPedido +
        "%0A" +

        "📍 Endereço: " +
        endereco +
        "%0A" +

        "📌 Referência: " +
        referencia +
        "%0A" +

        "💳 Pagamento: " +
        pagamento +
        "%0A" +

        "💰 Taxa de Entrega: R$ " +
        taxaEntrega.toFixed(2) +
        "%0A" +

        "🧾 TOTAL: R$ " +
        total.toFixed(2);

    /* ===================================== */
    /* NÚMERO WHATSAPP */
    /* ===================================== */

    const numero =
        "5599981711153";

    /* ===================================== */
    /* LINK WHATSAPP */
    /* ===================================== */

    const linkWhatsapp =
        `https://wa.me/${numero}?text=${mensagem}`;

    /* ===================================== */
    /* ABRIR WHATSAPP */
    /* ===================================== */

    window.open(
        linkWhatsapp,
        "_blank"
    );

    /* ===================================== */
    /* ALERTA DE SUCESSO */
    /* ===================================== */

    alert(
        "Pedido enviado para o WhatsApp com sucesso!"
    );

    /* ===================================== */
    /* LIMPAR CARRINHO */
    /* ===================================== */

    carrinho = [];

    contadorCarrinho.textContent = 0;

    atualizarCarrinho();

    /* ===================================== */
    /* LIMPAR FORMULÁRIO */
    /* ===================================== */

    document
        .getElementById("formPedido")
        .reset();

});

/* ========================================= */
/* FIM DO SCRIPT */
/* ========================================= */