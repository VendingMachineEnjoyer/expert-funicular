let movies = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("https://japceibal.github.io/japflix_api/movies-data.json")
    .then(res => res.json())
    .then(data => {
      movies = data;
    });

  document.getElementById("btnBuscar").addEventListener("click", () => {
    const query = document.getElementById("inputBuscar").value.toLowerCase();
    if (query.trim() === "") return;

    const results = movies.filter(m =>
      m.title.toLowerCase().includes(query) ||
      m.genres.join(" ").toLowerCase().includes(query) ||
      (m.tagline && m.tagline.toLowerCase().includes(query)) ||
      (m.overview && m.overview.toLowerCase().includes(query))
    );

    mostrarResultados(results);
  });
});

function mostrarResultados(results) {
  const contenedor = document.getElementById("lista");
  contenedor.innerHTML = "";

  results.forEach(movie => {
    const item = document.createElement("li");
    item.classList.add("list-group-item", "list-group-item-action", "bg-dark", "text-white");
    item.innerHTML = `
      <h5>${movie.title}</h5>
      <p>${movie.tagline || ""}</p>
      <div>${mostrarEstrellas(movie.vote_average)}</div>
    `;
    item.addEventListener("click", () => mostrarDetalle(movie));
    contenedor.appendChild(item);
  });
}

function mostrarEstrellas(vote) {
  const estrellas = Math.round(vote / 2);
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<span class="fa fa-star${i <= estrellas ? " checked text-warning" : "-o"}"></span>`;
  }
  return html;
}

function mostrarDetalle(movie) {
  document.getElementById("offcanvasTitle").innerText = movie.title;
  document.getElementById("offcanvasOverview").innerText = movie.overview || "";
  document.getElementById("offcanvasGenres").innerText = movie.genres.map(g => g.name).join(", ");

  document.getElementById("extraInfo").innerHTML = `
    <li><a class="dropdown-item">Año: ${movie.release_date.split("-")[0]}</a></li>
    <li><a class="dropdown-item">Duración: ${movie.runtime} min</a></li>
    <li><a class="dropdown-item">Presupuesto: $${movie.budget.toLocaleString()}</a></li>
    <li><a class="dropdown-item">Ganancias: $${movie.revenue.toLocaleString()}</a></li>
  `;

  const offcanvas = new bootstrap.Offcanvas("#offcanvasMovie");
  offcanvas.show();
}
