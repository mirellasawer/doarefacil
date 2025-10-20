// Produtos disponíveis para doação
const produtos = [
  { nome: "Arroz (5kg)", preco: 25.00 },
  { nome: "Feijão (1kg)", preco: 8.50 },
  { nome: "Açúcar (1kg)", preco: 4.20 },
  { nome: "Leite em pó (400g)", preco: 12.00 },
  { nome: "Óleo de cozinha (900ml)", preco: 7.50 },
  { nome: "Macarrão (500g)", preco: 5.00 },
  { nome: "Farinha de trigo (1kg)", preco: 6.30 }
];

// Referências DOM
const productList = document.getElementById("product-list");
const totalValueEl = document.getElementById("totalValue");
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const feedback = document.getElementById("feedback");
const finalizarBtn = document.getElementById("finalizarDoacao");

// Inicializa carrinho com zeros para cada produto
let carrinho = new Array(produtos.length).fill(0);

// Formata valor em Real brasileiro (R$)
function formatBRL(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Monta a tabela de produtos com inputs para quantidade
function montarTabela() {
  productList.innerHTML = ""; // limpa lista

  produtos.forEach((produto, index) => {
    const tr = document.createElement("tr");

    // Coluna nome do produto
    const tdNome = document.createElement("td");
    tdNome.textContent = produto.nome;
    tdNome.style.fontWeight = "600";

    // Coluna input quantidade
    const tdQtd = document.createElement("td");
    const inputQtd = document.createElement("input");
    inputQtd.type = "number";
    inputQtd.min = "0";
    inputQtd.value = carrinho[index]; // valor inicial do carrinho
    inputQtd.style.width = "60px";
    inputQtd.style.borderRadius = "8px";
    inputQtd.style.border = "1px solid #ccc";

    // Atualiza quantidade no carrinho e os totais ao alterar input
    inputQtd.addEventListener("input", () => {
      let val = parseInt(inputQtd.value);
      if (isNaN(val) || val < 0) val = 0;
      carrinho[index] = val;
      inputQtd.value = val; // evita entrada inválida
      atualizarTotais();
    });
    tdQtd.appendChild(inputQtd);

    // Coluna preço unitário
    const tdPreco = document.createElement("td");
    tdPreco.textContent = formatBRL(produto.preco);

    // Coluna subtotal do produto
    const tdSubtotal = document.createElement("td");
    tdSubtotal.id = `subtotal-${index}`;
    tdSubtotal.textContent = formatBRL(0);

    tr.appendChild(tdNome);
    tr.appendChild(tdQtd);
    tr.appendChild(tdPreco);
    tr.appendChild(tdSubtotal);

    productList.appendChild(tr);
  });
}

// Atualiza os subtotais de cada produto e o total geral
function atualizarTotais() {
  let total = 0;
  carrinho.forEach((qtd, idx) => {
    const subtotal = qtd * produtos[idx].preco;
    total += subtotal;

    const tdSubtotal = document.getElementById(`subtotal-${idx}`);
    if (tdSubtotal) {
      tdSubtotal.textContent = formatBRL(subtotal);
    }
  });
  totalValueEl.textContent = formatBRL(total);
}

// Validação do formulário de login/cadastro
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email.includes("@") || !email.includes(".")) {
    feedback.textContent = "Por favor, insira um e-mail válido.";
    feedback.style.color = "#b00020";
    finalizarBtn.disabled = true;
    return;
  }

  if (password.length < 6) {
    feedback.textContent = "A senha deve ter pelo menos 6 caracteres.";
    feedback.style.color = "#b00020";
    finalizarBtn.disabled = true;
    return;
  }

  feedback.textContent = "Cadastro realizado com sucesso! Agora você pode finalizar a doação.";
  feedback.style.color = "#00796B";
  finalizarBtn.disabled = false;
});

// Evento do botão finalizar doação
finalizarBtn.addEventListener("click", () => {
  const totalDoado = carrinho.reduce((acc, qtd, idx) => acc + qtd * produtos[idx].preco, 0);

  if (totalDoado <= 0) {
    alert("Por favor, selecione ao menos um produto para doar.");
    return;
  }

  alert(`Obrigado por sua generosidade!\nValor total da doação: ${formatBRL(totalDoado)}\nEm breve entraremos em contato pelo e-mail ${emailInput.value.trim()}.`);

  // Resetar formulário, feedback e carrinho
  loginForm.reset();
  finalizarBtn.disabled = true;
  feedback.textContent = "";
  carrinho.fill(0);
  montarTabela();
  atualizarTotais();
});

// Inicialização
montarTabela();
atualizarTotais();
