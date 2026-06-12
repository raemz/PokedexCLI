import fs from "node:fs/promises";

export function calculateWeight(pokemons) {
    let totalWeight = 0;
    pokemons.forEach(pokemon => {
        if(pokemon.status === 'fulfilled') {
            totalWeight += pokemon.value.weight;
        }
    });
    return totalWeight;
}