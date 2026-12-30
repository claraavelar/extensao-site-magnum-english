const WHATSAPP_NUM = "5531995991537";
const BRAND_NAME = "Magnum English";
const opcoes = document.querySelectorAll(".opt");
const trilhas = document.querySelectorAll('.opt[data-plano-sync="true"]');
const resumo = document.getElementById("resumo");
const botao = document.getElementById("cta");

let precoPlanoAtual = "R$480/mês";
let rotuloPlanoAtual = "Mensal";

function link(msg) {
  return "https://wa.me/" + WHATSAPP_NUM + "?text=" + encodeURIComponent(msg);
}

function sincronizarTrilhas() {
  trilhas.forEach(function (trilha) {
    trilha.dataset.preco = precoPlanoAtual;
    const precoEl = trilha.querySelector(".preco");
    if (precoEl) precoEl.textContent = precoPlanoAtual;
  });
}

function selecionar(opcao) {
  const nome = opcao.dataset.nome;

  // Se clicou num dos planos principais, atualiza o preço base das trilhas
  if (nome.includes("Anual")) {
    precoPlanoAtual = "R$408/mês";
    rotuloPlanoAtual = "Anual · 15% OFF";
    sincronizarTrilhas();
  } else if (nome.includes("Mensal")) {
    precoPlanoAtual = "R$480/mês";
    rotuloPlanoAtual = "Mensal";
    sincronizarTrilhas();
  }

  opcoes.forEach(function (item) {
    item.setAttribute("aria-pressed", String(item === opcao));
  });

  const preco = opcao.dataset.preco;
  const detalhePlano = opcao.dataset.planoSync === "true" ? " (" + rotuloPlanoAtual + ")" : "";

  resumo.textContent = nome + detalhePlano + " · " + preco;
  botao.href = link(
    "Oi, " + BRAND_NAME + "! Tenho interesse em: " + nome + detalhePlano + " (" + preco + ")."
  );
}

opcoes.forEach(function (opcao) {
  opcao.addEventListener("click", function () { selecionar(opcao); });
});

sincronizarTrilhas();
selecionar(document.querySelector('.opt[aria-pressed="true"]'));