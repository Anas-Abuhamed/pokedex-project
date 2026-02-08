import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
 let trimmedInput = input.trim();
 trimmedInput = trimmedInput.toLowerCase();
 const words: string[] = trimmedInput.split(" ");
 return words;
}

export async function startREPL(state: State) {
  const { rl, commands } = state;

  rl.prompt();

  rl.on("line", async (line) => {
    const words = cleanInput(line);

 
    if (words.length === 0) {
      rl.prompt();
      return;
    }

     const commandName = words[0];
    const command = commands[commandName];

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...words.slice(1));
    } catch (err) {
      console.error("Error running command:", err);
    }

    rl.prompt();
  });
}
