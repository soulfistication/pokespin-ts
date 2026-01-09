import React, { useState, useEffect } from "react";
import { PokemonManager } from "../model/PokemonManager";
import { NetworkClient } from "../model/NetworkClient";
import { pokemonDTOToPokemon } from "../model/Pokemon";
import { colors } from "../styles/colors";
import "./SuccessView.css";

interface SuccessViewProps {
  pokemonNumber: number;
  onDismiss: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ pokemonNumber, onDismiss }) => {
  const [pokemon, setPokemon] = useState<{
    id: number;
    name: string;
    weight: number;
    height: number;
    baseExperience: number;
    isUnlocked: boolean;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [scale, setScale] = useState(0.1);

  useEffect(() => {
    loadPokemon();
  }, []);

  useEffect(() => {
    if (!isLoading && pokemon) {
      setScale(1.0);
    }
  }, [isLoading, pokemon]);

  const loadPokemon = async () => {
    // Check if already unlocked
    const existingPokemon = PokemonManager.fetchPokemon(pokemonNumber);
    if (existingPokemon?.isUnlocked) {
      setPokemon(existingPokemon);
      setIsLoading(false);
      return;
    }

    // Fetch from API
    try {
      const client = new NetworkClient();
      const pokemonDTO = await client.requestJSON(pokemonNumber);
      const newPokemon = pokemonDTOToPokemon(pokemonDTO, true);
      setPokemon(newPokemon);
      PokemonManager.add(newPokemon);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching Pokemon:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="success-view">
      <div className="success-header">
        <button className="close-button" onClick={onDismiss}>
          Close
        </button>
        <h2 className="success-title">Pokemon Unlocked!</h2>
        <div style={{ width: "60px" }} /> {/* Spacer for centering */}
      </div>

      <div className="success-content">
        {isLoading ? (
          <div className="loading-spinner">
            <div className="spinner" />
          </div>
        ) : pokemon ? (
          <>
            <div className="success-spacer" />
            
            <div
              className="pokemon-image-container"
              style={{
                transform: `scale(${scale})`,
                transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <img
                src={`/images/${pokemonNumber}.png`}
                alt={pokemon.name}
                className="pokemon-image"
                onError={(e) => {
                  // Fallback if image doesn't exist
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            <h3
              className="pokemon-name"
              style={{
                transform: scale === 1.0 ? "scale(1.2)" : "scale(1.0)",
                transition: "transform 0.5s ease-in-out 0.3s",
              }}
            >
              {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
            </h3>

            <div className="pokemon-details">
              <p>Weight: {pokemon.weight} kg</p>
              <p>Height: {pokemon.height} cm</p>
              <p>Base Experience: {pokemon.baseExperience}</p>
            </div>

            <div className="success-spacer" />
          </>
        ) : (
          <div className="error-message">
            <p>Failed to load Pokemon data</p>
          </div>
        )}
      </div>
    </div>
  );
};
