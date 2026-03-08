import { toast } from "react-toastify";
import { mapCryptoPrice } from "../mapper/CryptoMapper";

const API_KEY = import.meta.env.VITE_API_KEY;

export async function getCryptoPrice(symbol: string) {
  const response = await fetch(
    `https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=${API_KEY}`,
  );

  if (!response.ok) {
    toast.error("Failed to fetch crypto price");
  }

  const data = await response.json();

  return mapCryptoPrice(data);
}
