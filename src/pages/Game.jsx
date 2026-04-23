import { useState } from "react";
import { locais } from "../data/locais";
import { useGeolocation } from "../hooks/useGeolocation";
import Pista from "../components/Pista";
import Premio from "../components/Premio";
import Camera from "../components/Camera";
import Mapa from "../components/Mapa";
// 📏 Função de distância (GPS)
function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export default function Game() {
  const posicao = useGeolocation();

  const [indice, setIndice] = useState(0);
  const [premios, setPremios] = useState([]);

  const localAtual = locais[indice];

  // 🔄 Carregando GPS
  if (!posicao) {
    return <p>📍 Pegando sua localização...</p>;
  }

  // 🏁 Final do jogo
  if (indice >= locais.length) {
    return (
      <div style={{ textAlign: "center" }}>
        <h1>🎉 Parabéns!</h1>
        <p>Você encontrou todos os prêmios!</p>
        <p>Total coletado: {premios.length} 🍄</p>
      </div>
    );
  }

  // 📏 Distância até o local atual
  const distancia = calcularDistancia(
    posicao.lat,
    posicao.lng,
    localAtual.latitude,
    localAtual.longitude
  );

  const chegou = distancia < 0.05; // 50 metros

  // 🍄 Coletar prêmio
  function coletar() {
    setPremios([...premios, "🍄"]);
    setIndice(indice + 1);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎮 Caça ao Tesouro</h1>

      {/* 🧩 Pista */}
      <Pista texto={localAtual.pista} />

      {/* 🗺️ Mapa */}
      <Mapa posicao={posicao} locais={[localAtual]} />

      {/* 📏 Distância */}
      <p>
        📍 Distância até o local:{" "}
        <strong>{(distancia * 1000).toFixed(0)} metros</strong>
      </p>

      {/* 📊 Progresso */}
      <p>
        🏆 Progresso: {premios.length} / {locais.length}
      </p>

      {/* 🎯 Se chegou */}
      {chegou ? (
        <div style={{ marginTop: "20px" }}>
          <h2>🎉 Você encontrou o local!</h2>

          {/* 📸 Câmera */}
          <Camera />

          {/* 🍄 Prêmio */}
          <Premio onColetar={coletar} />
        </div>
      ) : (
        <p>🚶 Vá até o local para desbloquear o prêmio</p>
      )}
    </div>
  );
}