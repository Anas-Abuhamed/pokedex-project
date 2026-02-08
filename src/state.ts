import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => void;
};
export type State = {
 rl: Interface;
 commands: Record<string, CLICommand>;
 pokeAPI: PokeAPI;
 pokedex: Record<string, any>
 nextLocationsURL: string | null;
 prevLocationsURL: string | null;
}

export function initState() {
 const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > "
 })
 const commands = getCommands();
 const pokedex: Record<string, any> = {}; 
 return {
   rl,
   commands,
   pokedex,
   pokeAPI: new PokeAPI(),
   nextLocationsURL: null,
   prevLocationsURL: null,
 }
}

