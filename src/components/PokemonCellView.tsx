import React from "react";
import { PokemonManager } from "../model/PokemonManager";
import { colors } from "../styles/colors";
import "./PokemonCellView.css";

interface PokemonCellViewProps {
  pokemonNumber: number;
  onClick?: () => void;
}

export const PokemonCellView: React.FC<PokemonCellViewProps> = ({
  pokemonNumber,
  onClick,
}) => {
  const pokemon = PokemonManager.fetchPokemon(pokemonNumber);
  const isUnlocked = pokemon?.isUnlocked ?? false;

  return (
    <div className="pokemon-cell" onClick={onClick}>
      {isUnlocked ? (
        <img
          src={`/images/${pokemonNumber}.png`}
          alt={`Pokemon ${pokemonNumber}`}
          className="pokemon-cell-image"
          onError={(e) => {
            // Fallback if image doesn't exist
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <div className="pokemon-cell-locked">
          <span className="pokemon-cell-number">#{pokemonNumber}</span>
          <span className="pokemon-cell-lock">🔒</span>
        </div>
      )}
    </div>
  );
};
