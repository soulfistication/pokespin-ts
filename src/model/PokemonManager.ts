import { Pokemon } from "./Pokemon";

export class PokemonManager {
  private static storageKey = "pokespin_pokemons";

  private static getPokemonsFromStorage(): Pokemon[] {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  }

  private static savePokemonsToStorage(pokemons: Pokemon[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(pokemons));
  }

  static fetchPokemon(number: number): Pokemon | null {
    const pokemons = this.getPokemonsFromStorage();
    return pokemons.find((p) => p.id === number) || null;
  }

  static add(pokemon: Pokemon): void {
    const pokemons = this.getPokemonsFromStorage();
    const existingIndex = pokemons.findIndex((p) => p.id === pokemon.id);
    
    if (existingIndex >= 0) {
      pokemons[existingIndex] = pokemon;
    } else {
      pokemons.push(pokemon);
    }
    
    this.savePokemonsToStorage(pokemons);
  }

  static fetchPokemons(): Pokemon[] {
    return this.getPokemonsFromStorage();
  }

  static deletePokemon(number: number): void {
    const pokemons = this.getPokemonsFromStorage();
    const filtered = pokemons.filter((p) => p.id !== number);
    this.savePokemonsToStorage(filtered);
  }

  static deletePokemons(): void {
    this.savePokemonsToStorage([]);
  }
}
