// Atualiza automaticamente o ano no rodapé
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.querySelector("footer span");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Dá um feedback simples ao clicar nos botões
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      console.log("Download iniciado:", btn.textContent.trim());
      alert("Você iniciou o download de: " + btn.textContent.trim());
    });
  });
});
