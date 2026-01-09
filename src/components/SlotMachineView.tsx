import React, { useState, useEffect, useRef } from "react";
import { gameStats } from "../model/GameStats";
import { PokemonManager } from "../model/PokemonManager";
import { Constants } from "../model/Constants";
import { colors } from "../styles/colors";
import "./SlotMachineView.css";

interface SlotMachineViewProps {
  pokemonNumber: number;
  onDismiss: () => void;
  onWin?: () => void;
}

export const SlotMachineView: React.FC<SlotMachineViewProps> = ({
  pokemonNumber,
  onDismiss,
  onWin,
}) => {
  const [selectedRows, setSelectedRows] = useState<[number, number, number]>([4, 4, 4]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showWinAlert, setShowWinAlert] = useState(false);
  const [showLossAlert, setShowLossAlert] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const wheelRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  const slotSymbol = (row: number): string => {
    if (row % 4 === 0) return "♠️";
    if (row % 4 === 1) return "♥️";
    if (row % 4 === 2) return "♣️";
    return "♦️";
  };

  const scrollToRow = (wheelIndex: number, row: number) => {
    const wheel = wheelRefs[wheelIndex].current;
    if (wheel) {
      const item = wheel.querySelector(`[data-row="${row}"]`) as HTMLElement;
      if (item) {
        item.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const spin = () => {
    if (gameStats.energy === 0) {
      setAlertTitle("No Energy");
      setAlertMessage("You need energy to spin! Energy regenerates over time (1 per hour).");
      setShowLossAlert(true);
      return;
    }

    setIsSpinning(true);
    setShowWinAlert(false);

    // Animate each wheel with different timings
    const baseRow = Math.floor(Math.random() * 13) + 12;
    const firstFinalRow = baseRow + Math.floor(Math.random() * 11) + 20;
    const secondFinalRow = baseRow + Math.floor(Math.random() * 11) + 25;
    const thirdFinalRow = baseRow + Math.floor(Math.random() * 11) + 30;

    // Animate wheels with staggered timing
    setTimeout(() => {
      setSelectedRows([firstFinalRow, selectedRows[1], selectedRows[2]]);
      scrollToRow(0, firstFinalRow);
    }, 0);

    setTimeout(() => {
      setSelectedRows([firstFinalRow, secondFinalRow, selectedRows[2]]);
      scrollToRow(1, secondFinalRow);
    }, 200);

    setTimeout(() => {
      setSelectedRows([firstFinalRow, secondFinalRow, thirdFinalRow]);
      scrollToRow(2, thirdFinalRow);
    }, 400);

    // Calculate results after animation
    setTimeout(() => {
      const firstSymbol = slotSymbol(firstFinalRow);
      const secondSymbol = slotSymbol(secondFinalRow);
      const thirdSymbol = slotSymbol(thirdFinalRow);

      const firstHit = firstSymbol === secondSymbol;
      const secondHit = secondSymbol === thirdSymbol;
      const thirdHit = firstSymbol === thirdSymbol;

      const successHit = firstHit && secondHit;

      // Record the spin
      gameStats.recordSpin(successHit);
      setIsSpinning(false);

      if (successHit) {
        // Unlock the pokemon
        let pokemon = PokemonManager.fetchPokemon(pokemonNumber);
        if (!pokemon) {
          // Create a basic pokemon entry if it doesn't exist
          pokemon = {
            id: pokemonNumber,
            name: `pokemon-${pokemonNumber}`,
            weight: 0,
            height: 0,
            baseExperience: 0,
            isUnlocked: true,
          };
        } else {
          pokemon.isUnlocked = true;
        }
        PokemonManager.add(pokemon);
        
        setShowWinAlert(true);
        setTimeout(() => {
          if (onWin) {
            onWin();
          }
        }, 1500);
      } else {
        let message = "You lost! Please try again.";
        let title = "Try Again";

        if (firstHit || secondHit || thirdHit) {
          message = "So close! You matched 2 symbols. Try again!";
          title = "Almost There!";
        }

        setAlertTitle(title);
        setAlertMessage(message);
        setShowLossAlert(true);
      }
    }, 1900);
  };

  useEffect(() => {
    // Initialize wheel positions
    selectedRows.forEach((row, index) => {
      setTimeout(() => scrollToRow(index, row), 100);
    });
  }, []);

  // Don't render if parent is showing success view
  // (This is handled by the parent component's conditional rendering)

  return (
    <div className="slot-machine-view">
      <div className="slot-machine-header">
        <button className="close-button" onClick={onDismiss}>
          Close
        </button>
        <h2 className="slot-machine-title">Slot Machine</h2>
        <div style={{ width: "60px" }} /> {/* Spacer for centering */}
      </div>

      <div className="slot-machine-content">
        <h3 className="pokemon-number-label">Pokemon #{pokemonNumber}</h3>

        <div className="energy-stats">
          <p
            className="energy-text"
            style={{ color: gameStats.energy > 0 ? colors.green : colors.red }}
          >
            ⚡ Energy: {gameStats.energy}/{gameStats.maxEnergy}
          </p>
          <p className="stats-text">
            Spins: {gameStats.totalSpins} | Wins: {gameStats.totalWins} | Win Rate:{" "}
            {gameStats.winRate.toFixed(1)}%
          </p>
        </div>

        <div className="slot-wheels-container">
          {[0, 1, 2].map((index) => (
            <div key={index} className="slot-wheel-wrapper">
              <div
                ref={wheelRefs[index]}
                className="slot-wheel"
                style={{ scrollBehavior: "smooth" }}
              >
                {Array.from({ length: Constants.numberOfRowsInSlotMachine }, (_, i) => (
                  <div
                    key={i}
                    data-row={i}
                    className="slot-wheel-item"
                  >
                    {slotSymbol(i)}
                  </div>
                ))}
              </div>
              <div className="slot-wheel-indicator" />
            </div>
          ))}
        </div>

        {showWinAlert && (
          <div className="win-alert">
            <h2>🎉 WINNER! 🎉</h2>
          </div>
        )}

        <button
          className={`spin-button ${gameStats.energy > 0 && !isSpinning ? "" : "disabled"}`}
          onClick={spin}
          disabled={gameStats.energy === 0 || isSpinning}
        >
          SPIN
        </button>
      </div>

      {showLossAlert && (
        <div className="alert-overlay">
          <div className="alert-dialog">
            <h3>{alertTitle}</h3>
            <p>{alertMessage}</p>
            <div className="alert-buttons">
              <button
                className="alert-button alert-button-cancel"
                onClick={() => {
                  setShowLossAlert(false);
                  onDismiss();
                }}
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
