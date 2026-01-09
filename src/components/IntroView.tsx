import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { gameStats } from "../model/GameStats";
import { PokemonManager } from "../model/PokemonManager";
import { Constants } from "../model/Constants";
import { colors } from "../styles/colors";
import "./IntroView.css";

export const IntroView: React.FC = () => {
  const navigate = useNavigate();
  const [showResetAlert, setShowResetAlert] = useState(false);
  const [unlockedCount, setUnlockedCount] = useState(0);

  useEffect(() => {
    updateStats();
  }, []);

  const updateStats = () => {
    const count = PokemonManager.fetchPokemons().filter((p) => p.isUnlocked).length;
    setUnlockedCount(count);
  };

  const resetProgress = () => {
    PokemonManager.deletePokemons();
    gameStats.reset();
    updateStats();
  };

  return (
    <div className="intro-view">
      <div className="intro-content">
        <div className="intro-spacer" />
        
        <h1 className="intro-title">Welcome to PokeSpin! 🎰</h1>
        
        <div className="intro-info">
          <p className="intro-description">
            Spin the slot machine to collect all {Constants.numberOfPokemonsDisplayed} Pokemon!
          </p>
          
          <div className="intro-divider" />
          
          <div className="intro-stats">
            <p className="intro-stats-title">Your Progress:</p>
            <p>• Collected: {unlockedCount}/{Constants.numberOfPokemonsDisplayed}</p>
            <p>• Total Spins: {gameStats.totalSpins}</p>
            <p>• Win Rate: {gameStats.winRate.toFixed(1)}%</p>
            <p>• Energy: {gameStats.energy}/{gameStats.maxEnergy}</p>
          </div>
        </div>
        
        <div className="intro-spacer" />
        
        <div className="intro-buttons">
          <button
            className="intro-button intro-button-primary"
            onClick={() => navigate("/pokedex")}
          >
            View Pokédex
          </button>
          
          <button
            className="intro-button intro-button-secondary"
            onClick={() => setShowResetAlert(true)}
          >
            Reset Progress
          </button>
        </div>
      </div>
      
      {showResetAlert && (
        <div className="alert-overlay">
          <div className="alert-dialog">
            <h3>Confirm reset progress.</h3>
            <p>Are you sure you want to erase your precious Pokemon?</p>
            <div className="alert-buttons">
              <button
                className="alert-button alert-button-cancel"
                onClick={() => setShowResetAlert(false)}
              >
                Cancel
              </button>
              <button
                className="alert-button alert-button-destructive"
                onClick={() => {
                  resetProgress();
                  setShowResetAlert(false);
                }}
              >
                Reset progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
