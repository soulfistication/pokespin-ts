import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { gameStats } from "../model/GameStats";
import { PokemonManager } from "../model/PokemonManager";
import { Constants } from "../model/Constants";
import { PokemonCellView } from "./PokemonCellView";
import { SlotMachineView } from "./SlotMachineView";
import { SuccessView } from "./SuccessView";
import { colors } from "../styles/colors";
import "./PokemonCollectionView.css";

export const PokemonCollectionView: React.FC = () => {
  const navigate = useNavigate();
  const [showStats, setShowStats] = useState(false);
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [selectedPokemon, setSelectedPokemon] = useState<number | null>(null);
  const [showSlotMachine, setShowSlotMachine] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    updateProgress();
  }, []);

  const updateProgress = () => {
    const count = PokemonManager.fetchPokemons().filter((p) => p.isUnlocked).length;
    setUnlockedCount(count);
  };

  const handlePokemonTap = (pokemonNumber: number) => {
    setSelectedPokemon(pokemonNumber);
    const pokemon = PokemonManager.fetchPokemon(pokemonNumber);
    const isUnlocked = pokemon?.isUnlocked ?? false;

    if (isUnlocked) {
      setShowSuccess(true);
    } else {
      setShowSlotMachine(true);
    }
  };

  const handleDismiss = () => {
    setShowSlotMachine(false);
    setShowSuccess(false);
    setSelectedPokemon(null);
    updateProgress();
  };

  const handleWin = () => {
    setShowSlotMachine(false);
    if (selectedPokemon) {
      setShowSuccess(true);
    }
  };

  const statsMessage = `
📊 Game Statistics

Total Spins: ${gameStats.totalSpins}
Wins: ${gameStats.totalWins}
Losses: ${gameStats.totalLosses}
Win Rate: ${gameStats.winRate.toFixed(1)}%

Collection Progress: ${gameStats.collectionProgress.toFixed(0)}%
Energy: ${gameStats.energy}/${gameStats.maxEnergy}
  `.trim();

  return (
    <div className="pokemon-collection-view">
      <div className="collection-header">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>
        <h1 className="collection-title">Pokédex</h1>
        <button className="stats-button" onClick={() => setShowStats(true)}>
          Stats
        </button>
      </div>

      <div className="collection-content">
        <div className="progress-section">
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${gameStats.collectionProgress}%` }}
            />
          </div>
          <p className="progress-text">
            Collection: {unlockedCount}/{Constants.numberOfPokemonsDisplayed} (
            {gameStats.collectionProgress.toFixed(0)}%)
          </p>
        </div>

        <div className="collection-grid">
          {Array.from({ length: Constants.numberOfPokemonsDisplayed }, (_, i) => i + 1).map(
            (pokemonNumber) => (
              <PokemonCellView
                key={pokemonNumber}
                pokemonNumber={pokemonNumber}
                onClick={() => handlePokemonTap(pokemonNumber)}
              />
            )
          )}
        </div>
      </div>

      {showSlotMachine && selectedPokemon && !showSuccess && (
        <div className="modal-overlay">
          <div className="modal-content-fullscreen">
            <SlotMachineView
              pokemonNumber={selectedPokemon}
              onDismiss={handleDismiss}
              onWin={handleWin}
            />
          </div>
        </div>
      )}

      {showSuccess && selectedPokemon && (
        <div className="modal-overlay">
          <div className="modal-content-fullscreen">
            <SuccessView
              pokemonNumber={selectedPokemon}
              onDismiss={handleDismiss}
            />
          </div>
        </div>
      )}

      {showStats && (
        <div className="alert-overlay">
          <div className="alert-dialog">
            <h3>Game Statistics</h3>
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{statsMessage}</pre>
            <div className="alert-buttons">
              <button
                className="alert-button alert-button-cancel"
                onClick={() => setShowStats(false)}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
