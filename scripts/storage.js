function obterFavoritos(){

    const favoritos = localStorage.getItem("favoritos");

    if(favoritos){

        return JSON.parse(favoritos);

    }

    return [];

}


function salvarFavoritos(lista){

    localStorage.setItem(

        "favoritos",

        JSON.stringify(lista)

    );

}


function adicionarFavorito(filme){

    const favoritos = obterFavoritos();

    const existe = favoritos.some(

        favorito => favorito.imdbID === filme.imdbID

    );

    if(existe){

        alert("Esse filme já está nos favoritos.");

        return;

    }

    favoritos.push(filme);

    salvarFavoritos(favoritos);

    alert("Filme adicionado aos favoritos!");

}

function removerFavorito(id){

    const favoritos = obterFavoritos();

    const novaLista = favoritos.filter(filme =>{

        return filme.imdbID !== id;

    });

    salvarFavoritos(novaLista);

}

function favoritoExiste(id){

    const favoritosExistentes = obterFavoritos();

    return favoritosExistentes.some(filme => filme.imdbID === id);
    

}

