import fs from "node:fs/promises"
import { calculateWeight } from "../utils/calculatePokemonWeight.js";

export async function getPokemonTeam(array) {
    const pokemons = await Promise.allSettled(
        array.map(name => getPokemon(name))
    );

    for(let i = 0; i < pokemons.length; i++) {

        if(pokemons[i].status === 'fulfilled') {
            console.log(pokemons[i].value.name);
            console.log("Pokemon Weight: ", pokemons[i].value.weight);
        } else {
            console.log(`The Pokemon ${array[i]} Doesnt Exists!`)
        }

    }

    console.log("Total Weight of your Pokemon Team: ", calculateWeight(pokemons));
}

export async function getPokemon(name) {

    // Check if the file exists, if yes thats what you return
    const file = `./cache/${name}.json`;

    if(await exists(file)) {
        try {
            const raw = await fs.readFile(
                file, "utf-8"
            );
            const data = JSON.parse(raw);
            return data;
        } catch(err) {
            console.log("Cache was invalid, fetching from API instead...")
        }
    } 
    // if not fetch the api then save it to the cache
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if(!response.ok) {
        throw new Error("Pokemon not Found!");
    }

    const data = await response.json();
    // save it
    try {
        await fs.writeFile(
        file, JSON.stringify(
            data,
            null,
            2
        )
        );
    } catch(err) {
        console.warn("Couldnt save to cache! Enjoy your Data! Error MSG: ", err.message);
    }
    
    return data;

}


// Helper function to determine if the file exists or not
async function exists(path) {
    try {
        await fs.access(path);
        return true;
    } catch {
        return false;
    }
}