import { getPokemon, getPokemonTeam } from "./services/pokemonServices.js";

async function main() {
    const names = [];

    const [first, second, ...rest] = process.argv;

    await getPokemonTeam(rest);

    //console.log(getNames(rest));

    
    // const pokemon = await getPokemon(name);

    // console.log(pokemon.name);
}

main();