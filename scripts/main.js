const botao = document.getElementById("buscar");
const input = document.getElementById("pesquisa");
const lista = document.getElementById("listaFilmes");

const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");

const modal = document.getElementById("modal");
const conteudoModal = document.getElementById("conteudoModal");

const selectGenero = document.getElementById("generos");

let paginaAtual = 1;
let pesquisaAtual = "";
let totalPaginas = 1;
let filmesCarregados = [];

botao.addEventListener("click", pesquisar);

// ---------------- LOADING ----------------
function mostrarLoading() {
    document.getElementById("loading").classList.remove("hidden");
}

function esconderLoading() {
    document.getElementById("loading").classList.add("hidden");
}

// ---------------- PAGINAÇÃO ----------------
function atualizarBotoes() {
    anterior.disabled = paginaAtual <= 1;
    proximo.disabled = paginaAtual >= totalPaginas;
}

// ---------------- CARREGAR PÁGINA ----------------
async function carregarPagina() {

    mostrarLoading();

    const dados = await buscarFilmes(pesquisaAtual, paginaAtual);

    esconderLoading();

    if (dados.Response === "False") {
        lista.innerHTML = `<p class="text-white">${dados.Error}</p>`;
        return;
    }

    filmesCarregados = [];

    for (const filme of dados.Search) {
        const detalhes = await buscarDetalhes(filme.imdbID);
        filmesCarregados.push(detalhes);
    }

    mostrarFilmes(filmesCarregados);

    popularGeneros();

    totalPaginas = Math.ceil(dados.totalResults / 10);

    document.getElementById("paginaInfo").textContent =
        `Página ${paginaAtual} de ${totalPaginas}`;

    atualizarBotoes();
}

// ---------------- PESQUISA ----------------
async function pesquisar() {

    pesquisaAtual = input.value.trim();

    if (pesquisaAtual === "") {
        alert("Digite um filme.");
        return;
    }

    paginaAtual = 1;

    await carregarPagina();
}

// ---------------- MOSTRAR FILMES ----------------
function mostrarFilmes(filmes) {

    lista.innerHTML = "";

    filmes.forEach(filme => {

        const card = document.createElement("div");

        card.className = "bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition";

        card.innerHTML = `
            <img
                src="${filme.Poster}"
                onerror="this.onerror=null; this.src='https://placehold.co/300x450?text=Sem+Poster';"
                class="w-full h-80 object-cover"
            />

            <div class="p-4">

                <h2 class="font-bold text-lg">${filme.Title}</h2>
                <p class="text-gray-400">${filme.Year}</p>
                <p class="text-green-500 mb-4">${filme.Type}</p>

                <div class="flex justify-center">
                    <button class="verMais bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg transition">
                        Ver mais
                    </button>
                </div>

            </div>
        `;

        lista.appendChild(card);

        const botao = card.querySelector(".verMais");

        botao.addEventListener("click", async () => {
            const dados = await buscarDetalhes(filme.imdbID);
            abrirModal(dados);
        });
    });
}

// ---------------- MODAL ----------------
function abrirModal(dados) {

    const jaExiste = favoritoExiste(dados.imdbID);

    const poster =
        dados.Poster === "N/A"
            ? "https://placehold.co/300x450?text=Sem+Poster"
            : dados.Poster;

    conteudoModal.innerHTML = `
        <div class="grid md:grid-cols-2 gap-8">

            <img
                src="${poster}"
                class="rounded-lg shadow-lg w-full"
                onerror="this.onerror=null;this.src='https://placehold.co/300x450?text=Sem+Poster';"
            >

            <div>

                <h2 class="text-4xl font-bold mb-4">${dados.Title}</h2>

                <p class="text-yellow-500 text-xl mb-3">
                    ⭐ IMDb: ${dados.imdbRating}
                </p>

                <p class="mb-2"><strong>🎭 Gênero:</strong> ${dados.Genre}</p>
                <p class="mb-2"><strong>🎬 Diretor:</strong> ${dados.Director}</p>
                <p class="mb-2"><strong>👥 Elenco:</strong> ${dados.Actors}</p>
                <p class="mb-2"><strong>⏱️ Duração:</strong> ${dados.Runtime}</p>
                <p class="mb-5"><strong>📖 Sinopse:</strong> ${dados.Plot}</p>

                ${
                    jaExiste
                    ? `<button class="bg-gray-500 text-white px-5 py-3 rounded-lg" disabled>✔ Já está nos favoritos</button>`
                    : `<button id="favoritar" class="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg">❤️ Favoritar</button>`
                }

                <button class="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg">
                    ASSISTIR
                </button>

            </div>
        </div>
    `;

    modal.classList.remove("hidden");

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });

    const botaoFavoritar = document.getElementById("favoritar");

    if (botaoFavoritar) {
        botaoFavoritar.addEventListener("click", () => {
            adicionarFavorito(dados);
            abrirModal(dados);
        });
    }
}

// ---------------- GÊNEROS ----------------
selectGenero.addEventListener("change", filtrarGenero);

function popularGeneros() {

    const generoSelecionado = selectGenero.value;

    selectGenero.innerHTML = `
        <option value="">Todos</option>
    `;

    const generos = new Set();

    filmesCarregados.forEach(filme => {
        filme.Genre.split(",").forEach(g => {
            generos.add(g.trim());
        });
    });

    generos.forEach(g => {
        selectGenero.innerHTML += `<option value="${g}">${g}</option>`;
    });

    selectGenero.value = generoSelecionado;

    filtrarGenero();
}

// ---------------- FILTRO ----------------
function filtrarGenero() {

    const genero = selectGenero.value;

    if (genero === "") {
        mostrarFilmes(filmesCarregados);
        return;
    }

    const filtrados = filmesCarregados.filter(filme =>
        filme.Genre.includes(genero)
    );

    mostrarFilmes(filtrados);
}

// ---------------- PAGINAÇÃO BOTÕES ----------------
proximo.addEventListener("click", () => {

    if (paginaAtual >= totalPaginas) {
        proximo.disabled = true;
        return;
    }

    paginaAtual++;

    carregarPagina();
});

anterior.addEventListener("click", () => {

    if (paginaAtual <= 1) {
        anterior.disabled = true;
        return;
    }

    paginaAtual--;

    carregarPagina();
});