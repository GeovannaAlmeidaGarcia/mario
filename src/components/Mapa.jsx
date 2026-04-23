import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});


import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Mapa({ posicao, locais }) {
  if (!posicao) return <p>Carregando mapa...</p>;

  return (
    <MapContainer
      center={[posicao.lat, posicao.lng]}
      zoom={18}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 📍 Sua posição */}
      <Marker position={[posicao.lat, posicao.lng]}>
        <Popup>Você está aqui 📍</Popup>
      </Marker>

      {/* 📌 Locais do jogo */}
      {locais.map((local) => (
        <Marker
          key={local.id}
          position={[local.latitude, local.longitude]}
        >
          <Popup>{local.nome}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default Mapa;