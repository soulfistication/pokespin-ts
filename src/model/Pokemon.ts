export interface Pokemon {
  id: number;
  name: string;
  weight: number;
  height: number;
  baseExperience: number;
  isUnlocked: boolean;
}

export interface PokemonDTO {
  id: number;
  name: string;
  weight: number;
  height: number;
  base_experience: number;
}

export function pokemonDTOToPokemon(dto: PokemonDTO, isUnlocked: boolean = false): Pokemon {
  return {
    id: dto.id,
    name: dto.name,
    weight: dto.weight,
    height: dto.height,
    baseExperience: dto.base_experience,
    isUnlocked,
  };
}
