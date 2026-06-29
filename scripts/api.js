async function buscarFilmes(nome, pagina = 1) {

    const resposta = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(nome)}&page=${pagina}`
    );

    return await resposta.json();
}

async function buscarDetalhes(id) {

    const resposta = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&i=${id}`
    );

    return await resposta.json();

}

async function embed(id) {

    const resposta = await fetch(
        `${EMBED_BASE_URL}${id}`
    );

    return await resposta.json();

    
}