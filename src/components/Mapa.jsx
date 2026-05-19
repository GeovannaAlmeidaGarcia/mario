import "./Mapa.css";

export default function Mapa({
  pontos,
  onOpen,
  resolvidas,
  trancadaIndex
}) {

  return (

    <section className="mapa-container">

      <img
        src="/mapaSenai.png"
        alt="Mapa"
        className="mapa-img"
      />

      {pontos.map((ponto, index) => {

        const bloqueado =
          index > trancadaIndex;

        return (

          <button
            key={ponto.id}

            className={`
              ponto
              ${bloqueado ? "bloqueado" : ""}
              ${resolvidas.has(ponto.id)
                ? "feito"
                : ""}
            `}

            style={{
              top: ponto.top,
              left: ponto.left
            }}

            disabled={bloqueado}

            onClick={() => onOpen(ponto)}
          >

            {resolvidas.has(ponto.id)
              ? "✅"
              : "📍"}

          </button>
        );
      })}
    </section>
  );
}