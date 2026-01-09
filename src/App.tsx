import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { IntroView } from "./components/IntroView";
import { PokemonCollectionView } from "./components/PokemonCollectionView";
import "./styles/App.css";

function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<IntroView />} />
          <Route path="/pokedex" element={<PokemonCollectionView />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
