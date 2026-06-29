
const lista = document.getElementById("listaFavoritos");
const modal = document.getElementById("modal");

const conteudoModal = document.getElementById("conteudoModal");

mostrarFavoritos();

function mostrarFavoritos() {


    const favoritos = obterFavoritos();


    lista.innerHTML = "";


    if (favoritos.length === 0) {

        lista.innerHTML = `
            <p class="text-white text-xl col-span-full text-center">
                Você ainda não possui filmes favoritos.
            </p>
        `;

        return;
    }

    favoritos.forEach(filme => {

        const card = document.createElement("div");

        card.className =
            "bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition";

        card.innerHTML = `

            <img
                src="${filme.Poster}"
                class="w-full h-80 object-cover"
                onerror="this.onerror=null; this.src='https://placehold.co/300x450?text=Sem+Poster';">

            <div class="p-4">

                <h2 class="font-bold text-lg text-white">

                    ${filme.Title}

                </h2>

                <p class="text-gray-400">

                    ${filme.Year}

                </p>

               <div class="flex gap-2 mt-4">

                <button class="detalhes bg-green-600 flex-1 py-2 rounded">

                        Ver detalhes

                </button>

                <button class="remover bg-red-600 flex-1 py-2 rounded">

                    Remover

                </button>

            </div>

            </div>

        `;

        lista.appendChild(card);

        // Procura apenas o botão desse card
        const botao = card.querySelector(".remover");

        botao.addEventListener("click", () => {

            removerFavorito(filme.imdbID);

            mostrarFavoritos();

        });
        const botaoDetalhes = card.querySelector(".detalhes");

        botaoDetalhes.addEventListener("click", () => {

            abrirModal(filme);

            mostrarFavoritos();

        });



    });


}


function abrirModal(filme){

conteudoModal.innerHTML = `

<div class="grid md:grid-cols-2 gap-8">

    <img
        src="${filme.Poster}"
        class="rounded-lg shadow-lg w-full"
        onerror="this.onerror=null; this.src='https://placehold.co/300x450?text=Sem+Poster';">

    <div>

        <h2 class="text-4xl font-bold mb-4">

            ${filme.Title}

        </h2>

        <p class="text-yellow-500 text-xl mb-3">

            ⭐ IMDb: ${filme.imdbRating}

        </p>

        <p class="mb-2">

            <strong>🎭 Gênero:</strong>

            ${filme.Genre}

        </p>

        <p class="mb-2">

            <strong>🎬 Diretor:</strong>

            ${filme.Director}

        </p>

        <p class="mb-2">

            <strong>👥 Elenco:</strong>

            ${filme.Actors}

        </p>

        <p class="mb-2">

            <strong>⏱️ Duração:</strong>

            ${filme.Runtime}

        </p>

        <p class="mb-5">

            <strong>📖 Sinopse:</strong>

            ${filme.Plot}

        </p>
       
                <button
                    class="Assistir bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg">

                    ASSISTIR

                </button>

    </div>

</div>

`;

    modal.classList.remove("hidden");}

    modal.addEventListener("click", (event) => {

    if (event.target === modal){

        modal.classList.add("hidden");

    }

});

