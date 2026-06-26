// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.log(error));

async function fetchData(){

    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const pokemonSprite = document.getElementById("pokemonSprite");

        //console.log(pokemonName);

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok){
            throw new Error("Couldn't fetch the resource!");
        }

        const data = await response.json();
        const sprite = data.sprites.front_default;

        console.log(sprite);

        pokemonSprite.src = sprite;
    }
    catch (error){
        console.error(error);
    }
}