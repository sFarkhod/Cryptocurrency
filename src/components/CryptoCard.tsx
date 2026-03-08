import { Button } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  SyncOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import type { Coin } from "../types/CryptoFetch";
import { formatCurrencyWithSpaces } from "../utils/formatCurrencyWithSpaces";

type Props = {
  coin: Coin;
  isUp: boolean;
  percentage: number;
  updateCoin: (symbol: string) => void;
  deleteCoin: (symbol: string) => void;
};

export default function CryptoCard({
  coin,
  isUp,
  percentage,
  updateCoin,
  deleteCoin,
}: Props) {
  return (
    <div
      key={coin.symbol}
      className="relative cursor-pointer rounded-xl bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 p-6 shadow-lg"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 pointer-events-none" />

      <div className="flex justify-between items-center">
        <h3 className="text-white mb-1">{coin.symbol}</h3>
        <Button
          disabled={coin.symbol === "DOGE" ? true : false}
          danger
          onClick={() => deleteCoin(coin.symbol)}
          icon={<DeleteOutlined />}
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="text-3xl text-white mb-2 transition-all duration-300">
          $ {formatCurrencyWithSpaces(coin.price)}
        </span>

        {coin.prevPrice && (
          <div
            className={`flex items-center gap-x-2 px-4 rounded-xl ${
              isUp
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {isUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            <span>
              {isUp ? "+ " : "- "}
              {formatCurrencyWithSpaces(percentage)}%
            </span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <Button
          style={{
            width: "100%",
            background: "linear-gradient(to right, #9333ea, #2563eb)",
            color: "white",
            border: "none",
          }}
          icon={<SyncOutlined />}
          onClick={() => updateCoin(coin.symbol)}
        >
          Update
        </Button>
      </div>
    </div>
  );
}
