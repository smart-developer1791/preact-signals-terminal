import { computed } from "@preact/signals";
import { tickers, type TickerData } from "../store";

const TickerItem = ({ ticker }: { ticker: TickerData }) => {
  const priceFormatted = computed(() => ticker.price.value.toFixed(2));
  const changeFormatted = computed(() => {
    const val = ticker.change.value;
    return `${val >= 0 ? '+' : ''}${val.toFixed(2)}%`;
  });
  
  const colorClass = computed(() => ticker.change.value >= 0 ? 'text-green-400' : 'text-red-400');

  return (
    <div className="flex items-center space-x-2 px-4 py-2 border-r border-terminal-border whitespace-nowrap">
      <span className="font-bold text-white">{ticker.symbol}</span>
      <span className="text-gray-300">{priceFormatted}</span>
      <span className={colorClass}>{changeFormatted}</span>
    </div>
  );
};

export function TickerTape() {
  const allTickers = tickers.value;

  return (
    <div className="flex overflow-hidden bg-terminal-panel border-b border-terminal-border w-full select-none shrink-0 group">
      <div className="flex shrink-0 min-w-full animate-marquee justify-around">
        {allTickers.map((t, i) => <TickerItem key={`1-${t.symbol}-${i}`} ticker={t} />)}
      </div>
      <div aria-hidden="true" className="flex shrink-0 min-w-full animate-marquee justify-around">
        {allTickers.map((t, i) => <TickerItem key={`2-${t.symbol}-${i}`} ticker={t} />)}
      </div>
    </div>
  );
}
