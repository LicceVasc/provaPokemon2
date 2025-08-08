import pokebola from '../assets/pokebola.webp'
import '../styles/Home.css'

const Container = () => {
    return(
        <>
        <div className='container'>
        <h1 className="titulo">Pokémon</h1>
        <img className="pokebola" src={pokebola} alt="pokebola" />
        </div>
        </>
    )
}

export default Container;