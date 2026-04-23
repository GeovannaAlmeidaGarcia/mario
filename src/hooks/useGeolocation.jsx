import { useState, useEffect } from "react";

export function useGeolocation() {
  const [posicao, setPosicao] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPosicao({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => console.error(error)
    );
  }, []);

  return posicao;
}