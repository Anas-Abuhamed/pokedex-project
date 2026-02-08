import type {State} from "./state.js";
export async function commandCatch(state: State, ...args: string[]) {
 const name = args[0];
 console.log(name);
if (!name) {
  console.log("Please provide a Pokémon name.");
  return;
}
 console.log(`Throwing a Pokeball at ${name}...`);
 try {
  const data = await state.pokeAPI.fetchPokemon(name);
   const rand = 1 - Math.random();
 const chance = 1 - (data.base_experience / 300);
 if(rand < chance) {
  state.pokedex[data.name] = data;
  console.log(`${name} was caught!\nYou may now inspect it with the inspect command.`);
 }
 else
 console.log(`${name} escaped!`);
}
 catch (err) {
  console.log(`Could not find Pokémon named ${name}.`);
  return;  
}
	
}
