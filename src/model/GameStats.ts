import { Constants } from "./Constants";
import { PokemonManager } from "./PokemonManager";

class GameStats {
  private static instance: GameStats;
  private storageKey = "pokespin_gameStats";

  private constructor() {
    // Initialize energy if first launch
    const stats = this.getStats();
    if (stats.energy === undefined) {
      this.energy = this.maxEnergy;
    }
  }

  static getInstance(): GameStats {
    if (!GameStats.instance) {
      GameStats.instance = new GameStats();
    }
    return GameStats.instance;
  }

  private getStats(): {
    totalSpins: number;
    totalWins: number;
    totalLosses: number;
    lastSpinDate: string | null;
    energy: number;
    maxEnergy: number;
  } {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      totalSpins: 0,
      totalWins: 0,
      totalLosses: 0,
      lastSpinDate: null,
      energy: 5,
      maxEnergy: 5,
    };
  }

  private saveStats(stats: {
    totalSpins: number;
    totalWins: number;
    totalLosses: number;
    lastSpinDate: string | null;
    energy: number;
    maxEnergy: number;
  }): void {
    localStorage.setItem(this.storageKey, JSON.stringify(stats));
  }

  get totalSpins(): number {
    return this.getStats().totalSpins;
  }

  set totalSpins(value: number) {
    const stats = this.getStats();
    stats.totalSpins = value;
    this.saveStats(stats);
  }

  get totalWins(): number {
    return this.getStats().totalWins;
  }

  set totalWins(value: number) {
    const stats = this.getStats();
    stats.totalWins = value;
    this.saveStats(stats);
  }

  get totalLosses(): number {
    return this.getStats().totalLosses;
  }

  set totalLosses(value: number) {
    const stats = this.getStats();
    stats.totalLosses = value;
    this.saveStats(stats);
  }

  get winRate(): number {
    if (this.totalSpins === 0) return 0.0;
    return (this.totalWins / this.totalSpins) * 100.0;
  }

  get collectionProgress(): number {
    const unlockedCount = PokemonManager.fetchPokemons().filter((p) => p.isUnlocked).length;
    return (unlockedCount / Constants.numberOfPokemonsDisplayed) * 100.0;
  }

  get energy(): number {
    const stats = this.getStats();
    const saved = stats.energy ?? this.maxEnergy;
    const maxEnergy = this.maxEnergy;

    // Regenerate energy if needed (1 energy per hour, max 5)
    if (stats.lastSpinDate) {
      const lastDate = new Date(stats.lastSpinDate);
      const now = new Date();
      const hoursSince = (now.getTime() - lastDate.getTime()) / (1000 * 60 * 60);
      const regenerated = Math.min(Math.floor(hoursSince), maxEnergy - saved);
      if (regenerated > 0) {
        const newEnergy = Math.min(saved + regenerated, maxEnergy);
        stats.energy = newEnergy;
        this.saveStats(stats);
        return newEnergy;
      }
    }
    return saved > 0 ? saved : maxEnergy;
  }

  set energy(value: number) {
    const stats = this.getStats();
    stats.energy = value;
    stats.lastSpinDate = new Date().toISOString();
    this.saveStats(stats);
  }

  get maxEnergy(): number {
    const stats = this.getStats();
    return stats.maxEnergy > 0 ? stats.maxEnergy : 5;
  }

  set maxEnergy(value: number) {
    const stats = this.getStats();
    stats.maxEnergy = value;
    this.saveStats(stats);
  }

  recordSpin(win: boolean): void {
    this.totalSpins += 1;
    if (win) {
      this.totalWins += 1;
    } else {
      this.totalLosses += 1;
    }
    this.energy = Math.max(0, this.energy - 1);
  }

  reset(): void {
    const stats = this.getStats();
    stats.totalSpins = 0;
    stats.totalWins = 0;
    stats.totalLosses = 0;
    stats.energy = this.maxEnergy;
    stats.lastSpinDate = null;
    this.saveStats(stats);
  }
}

export const gameStats = GameStats.getInstance();
