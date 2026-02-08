import type { State } from "./state.js";
export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area to explore.");
    return;
  }
  const name = args[0];
  console.log(`Exploring ${name}...`);
  try {
    const data = await state.pokeAPI.fetchLocation(name);
    
    const pokemonNames = data.pokemon_encounters?.map((p: any) => p.pokemon.name) ?? [];

    if (pokemonNames.length === 0) {
      console.log("No Pokemon found in this area.");
      return;
    }

    console.log("Found Pokemon:");
    for (const name of pokemonNames) {
      console.log(` - ${name}`);
    }
  } catch (err) {
    console.error("Error exploring location:", err);
  }
}
