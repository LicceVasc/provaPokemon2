import React from "react";
import "../styles/index.css";
import pokemon_img from "../assets/127658.jpg"; 

export default function App() {
  return (
    <div className="container_ranking">
      <header className="header">
        <h1>PokeRanking</h1>
      </header>

      <main className="main">
        <img src={pokemon_img} alt="Pokémon" className="pokemon-banner" />

        <aside className="sidebar">
          <h2>Pokémon</h2>
          <button className="btn-results">Mostrar Resultados</button>
          <button className="btn-create">Criar Votação</button>
        </aside>
      </main>
    </div>
  );
}
