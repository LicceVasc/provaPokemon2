import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import PokemonHome from "../pages/PokemonHome.jsx"; 
import PokemonForm from "../pages/PokemonForm.jsx";
import PokemonRanking from "../pages/PokemonRanking.jsx";
import PokemonVotos from "../pages/PokemonVotos.jsx";

const AppRoutes = () => {

    return (
        <Router>
            <nav>
               <ul className="links">
                <li><NavLink to="/" end>Início</NavLink></li>
                <li><NavLink to="/forms">Cadastro</NavLink></li>
                <li><NavLink to="/ranking">Ranking</NavLink></li>
                <li><NavLink to="/votos">Votos</NavLink></li>
                
            </ul>
            </nav>
            <Routes>
                <Route path="/" element={<PokemonHome />} />
                <Route path="/form" element={<PokemonForm />} />
                <Route path="/ranking" element={<PokemonRanking />} />
                <Route path="/votos" element={<PokemonVotos />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;