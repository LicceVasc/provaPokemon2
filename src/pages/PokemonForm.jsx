import { useNavigate } from "react-router-dom";
import "../styles/index.css";
import pokemon_img from "../assets/images.png"

export default function App() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/ranking");
  }

  return (
    <div className="container">
      <div className="left">
        <img
          src={pokemon_img}
          alt="Pokémon"
          className="pokemon-img"
        />
      </div>
      <div className="right">
        <h1 className="title">Pokémon</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Nome" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Senha" required />
          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
}