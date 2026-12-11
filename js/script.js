// menu do telemóvel: abre e fecha
const menu = document.getElementById("menu");
document.getElementById("botaoMenu").addEventListener("click", () => menu.classList.toggle("aberto"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("aberto"); });

// ao clicar num curso, abre a janela com a informação
const janela = document.getElementById("detalhe");
document.querySelectorAll(".curso").forEach(c => c.addEventListener("click", () => {
  const nome = c.dataset.nome;
  document.getElementById("dn").textContent = nome;
  document.getElementById("di").textContent = c.dataset.info;
  document.getElementById("dz").href = "https://wa.me/244959280437?text=" +
    encodeURIComponent("Olá! Quero saber mais sobre o curso de " + nome + ".");
  janela.showModal();
}));
document.getElementById("fechar").addEventListener("click", () => janela.close());

// esconde o botão do WhatsApp quando o contacto ou o rodapé aparecem, pra não tapar nada
const wa = document.querySelector(".wa");
const estado = new Map();
const vigia = new IntersectionObserver(es => {
  es.forEach(e => estado.set(e.target, e.isIntersecting));
  wa.classList.toggle("escondido", [...estado.values()].some(Boolean));
});
vigia.observe(document.getElementById("contacto"));
vigia.observe(document.querySelector(".rodape"));
