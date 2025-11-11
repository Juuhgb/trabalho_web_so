document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".nav-link");
  const main = document.getElementById("main-content");

  async function carregarPagina(page) {
    try {
      const response = await fetch(`pages/${page}.html`);
      if (!response.ok) throw new Error("Página não encontrada");
      const html = await response.text();
      main.innerHTML = html;
    } catch (error) {
      main.innerHTML = "<h2>Erro ao carregar a página</h2>";
      console.error(error);
    }
  }

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      const page = link.dataset.page;
      carregarPagina(page);
    });
  });

  carregarPagina("inicial");
});
