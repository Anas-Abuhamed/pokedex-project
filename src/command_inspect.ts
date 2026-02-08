import type { State } from "./state.js";
export async function commandInspect(state: State, ...args: string[]) {
 const name = args[0];
 if (!name) {
  console.log("Please provide a Pokémon name.");
  return;
 }
 const pokemon = state.pokedex[name.toLowerCase()];
if (!pokemon) {
  console.log("You have not caught that Pokémon.");
  return;
}
console.log(`Name: ${pokemon.name}`);
console.log(`Height: ${pokemon.height}`);
console.log(`Weight: ${pokemon.weight}`);

console.log("Stats:");
pokemon.stats.forEach((stat: any) => {
  console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
});

 console.log("Types:");
 pokemon.types.forEach((type: any) => {
  console.log(`  - ${type.type.name}`);
 });
}
