const btnpesquisarPOKE = document.getElementById("btnpesquisar");
const btnlimparPOKE = document.getElementById("btnlimpar");
const resultado = document.getElementById("resultado");
const imagemPokemon = document.getElementById("imagemPokemon");

btnpesquisarPOKE.addEventListener("click", event => {
    event.preventDefault();
    const inputNOME = document.getElementById("nomeinput");
    const valorNOME = inputNOME.value.trim(); 

    if (valorNOME === "") {
        alert("Por favor, insira um Pokémon válido.");
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${valorNOME}`;
    fetch(url) 
        .then(response => response.json()) 
        .then(data => {
            if (data.erro) {
                alert("O Pokémon digitado está inválido!");
                console.error("O Pokémon digitado está inválido");
            }
            atribuirCampos(data)
        })

        .catch(erro => {
            console.error("Erro ao Buscar o Pokémon");
            alert("Erro ao Buscar o Pokémon");
        })
});

function atribuirCampos(data){
    document.querySelector("#numero").value = data.id;
    document.querySelector("#tipo").value = data.types.map(tipo => tipo.type.name).join(", ");
    document.querySelector("#altura").value = data.height * 10 + "cm";
    document.querySelector("#peso").value = data.weight / 10 + "kg  ";
    imagemPokemon.src = data.sprites.other["official-artwork"].front_default;
}

btnlimparPOKE.addEventListener(`click`, (event) => {
    event.preventDefault();
    document.querySelector("#nomeinput").value = "";
    document.querySelector("#numero").value = "";
    document.querySelector("#tipo").value = "";
    document.querySelector("#altura").value = "";
    document.querySelector("#peso").value = "";
});