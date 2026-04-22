import "./Home.css";

function Home({ onStart }) {
  return (
    <div className="home">
      <div className="decor">
        <div className="cloud"></div>
        <div className="cloud cloud2"></div>
      </div>

      <div className="content">
        <h1>🍄 Caça Tesouro do Mario</h1>
        <p>Explore, descubra pistas e vença o desafio!</p>

        <button onClick={onStart}>
          ▶ Iniciar Aventura
        </button>
      </div>
    </div>
  );
}

export default Home;