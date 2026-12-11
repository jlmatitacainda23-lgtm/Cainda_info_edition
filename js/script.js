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
