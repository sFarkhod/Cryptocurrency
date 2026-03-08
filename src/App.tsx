import { Button, Input } from "antd";
import Navbar from "./components/Navbar";
import { SearchOutlined, SyncOutlined } from "@ant-design/icons";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getCryptoPrice } from "./api/cryptoApi";
import type { Coin } from "./types/CryptoFetch";
import { usePersistedState } from "./hooks/usePersistedState";
import CryptoCard from "./components/CryptoCard";

function App() {
  const [coins, setCoins] = usePersistedState<Coin[]>("cryptoAppCoins", [
    { symbol: "DOGE", price: 0 },
  ]);
  const [search, setSearch] = useState("");

  // !For update every 10 sec
  useEffect(() => {
    const interval = setInterval(() => {
      updateAll();
    }, 10000);

    return () => clearInterval(interval);
  }, [coins]);
  // !For the initial load
  useEffect(() => {
    updateAll();
  }, []);

  // !handlers
  const handleSearch = useCallback(async () => {
    const symbol = search.trim().toUpperCase();
    if (!symbol) return;

    const exists = coins.find((c) => c.symbol === symbol);
    if (exists) return;

    const data = await getCryptoPrice(symbol);

    setCoins((prev) => [
      ...prev,
      {
        symbol,
        price: data.price,
        prevPrice: data.price,
      },
    ]);

    setSearch("");
  }, [search, coins]);
  const updateCoin = useCallback(async (symbol: string) => {
    const data = await getCryptoPrice(symbol);

    setCoins((prev) =>
      prev.map((coin) =>
        coin.symbol === symbol
          ? {
              ...coin,
              prevPrice: coin.price,
              price: data.price,
            }
          : coin,
      ),
    );
  }, []);
  const deleteCoin = useCallback((symbol: string) => {
    setCoins((prev) => prev.filter((coin) => coin.symbol !== symbol));
  }, []);
  const updateAll = useCallback(async () => {
    const results = await Promise.all(
      coins.map(async (coin) => {
        const data = await getCryptoPrice(coin.symbol);

        return {
          ...coin,
          prevPrice: coin.price,
          price: data.price,
        };
      }),
    );

    setCoins(results);
  }, [coins]);

  return (
    <>
      <Navbar />
      <main className="p-6">
        <div className="flex items-center gap-x-2">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter cryptocurrency symbol (e.g., BTC, ETH)"
          />
          <Button
            onClick={handleSearch}
            style={{
              background: "linear-gradient(to right, #9333ea, #2563eb)",
              color: "white",
              border: "none",
            }}
            icon={<SearchOutlined />}
          >
            Search
          </Button>
          <Button onClick={updateAll} icon={<SyncOutlined />}>
            Update All
          </Button>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coins.map((coin) => {
            const isUp = useMemo(
              () => coin.price > (coin.prevPrice ?? 0),
              [coin.price, coin.prevPrice],
            );
            const percentage = useMemo(() => {
              if (!coin.prevPrice) return 0;
              return Math.abs(
                ((coin.price - coin.prevPrice) / coin.prevPrice) * 100,
              );
            }, [coin.price, coin.prevPrice]);

            return (
              <CryptoCard
                coin={coin}
                isUp={isUp}
                percentage={percentage}
                updateCoin={updateCoin}
                deleteCoin={deleteCoin}
              />
            );
          })}
        </div>
      </main>
    </>
  );
}

export default App;
