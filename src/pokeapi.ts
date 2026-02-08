import { Cache } from "./pokecache.js";
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  
};

export type Location = {
  id: number;
  name: string;
};

export class PokeAPI {
  private cache = new Cache(5 * 60 * 1000);
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url =
      pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20`;

   const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      console.log("Using cached data for", url);
      return cached;
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Failed to fetch locations");
    }

     const data = await res.json();
     this.cache.add(url, data);
     return data;
  }

  async fetchLocation(locationName: string): Promise<any> {
    const url = `https://pokeapi.co/api/v2/location-area/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached) {
      console.log("Using cached data for", locationName);
      return cached;
    }

    const res = await fetch(url);
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }
async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name.toLowerCase()}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) {
      console.log("Using cached data for", name);
      return cached;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Could not fetch Pokémon: ${name}`);

    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }
}
