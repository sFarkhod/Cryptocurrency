export interface CryptoPriceApiResponse {
  USD?: number;
}

export interface CryptoPrice {
  price: number;
}

export interface Coin {
  symbol: string;
  price: number;
  prevPrice?: number;
};
