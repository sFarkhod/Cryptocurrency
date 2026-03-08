import type { CryptoPrice, CryptoPriceApiResponse } from "../types/CryptoFetch";

export function mapCryptoPrice(data: CryptoPriceApiResponse): CryptoPrice {
  return {
    price: data?.USD ?? 0,
  };
}
