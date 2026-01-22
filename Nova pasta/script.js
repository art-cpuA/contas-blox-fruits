let carrinho = [];
let total = 0;

const CHAVE_PIX = "arthurrodriguesalv15@gmail.com";
const WHATSAPP_NUMERO = "556392111875"; // +55 63 9211-1875

function adicionarAoCarrinho() {
  carrinho = [{
    nome: "Conta Blox Fruits - Nível Aleatório",
    preco: 2
  }];

  total = 2;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalSpan = document.getElementById("total");

  lista.innerHTML = "";

  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.nome + " - R$ " + item.preco.toFixed(2);
    lista.appendChild(li);
  });

  totalSpan.textContent = total.toFixed(2);
}

function mostrarPagamento() {
  if (carrinho.length === 0) {
    alert("Clique em Comprar primeiro!");
    return;
  }

  document.getElementById("pagamento").style.display = "block";
  document.getElementById("valor-pix").textContent = total.toFixed(2);
}

function abrirBanco() {
  alert(
    "Abra o app do seu banco e faça um Pix.\n\n" +
    "Chave Pix:\n" +
    CHAVE_PIX + "\n\n" +
    "Valor: R$ " + total.toFixed(2)
  );

  document.getElementById("btn-ja-paguei").style.display = "inline-block";
}

function confirmarPagamento() {
  const mensagem = gerarMensagemWhatsApp();
  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");

  carrinho = [];
  total = 0;
  atualizarCarrinho();

  document.getElementById("pagamento").style.display = "none";
  document.getElementById("btn-ja-paguei").style.display = "none";
}

function gerarMensagemWhatsApp() {
  let msg = "Olá! Já paguei via Pix.\n\n";
  msg += "Produto: Conta Blox Fruits\n";
  msg += "Nível: Aleatório\n";
  msg += "Valor: R$ " + total.toFixed(2) + "\n";
  msg += "Chave Pix: " + CHAVE_PIX;

  return msg;
}

function compartilharSite() {
  const url = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: "Loja Blox Fruits",
      text: "Compre contas Blox Fruits por apenas R$ 2,00!",
      url: url
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(url).then(() => {
      alert("Link da loja copiado!\n\nAgora é só colar e enviar.");
    });
  }
}
