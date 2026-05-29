import { computed } from "@preact/signals";
import { asks, bids, type Order } from "../store";

const OrderRow = ({ order }: { order: Order }) => {
  const isBid = order.type === 'bid';
  const colorClass = isBid ? 'text-bid' : 'text-ask';

  const priceFormatted = computed(() => order.price.value.toFixed(2));
  const sizeFormatted = computed(() => order.size.value.toFixed(4));
  const totalFormatted = computed(() => order.total.value.toFixed(2));
  
  return (
    <div className={`grid grid-cols-3 gap-4 text-sm py-0.5 hover:bg-terminal-border/50 cursor-pointer`}>
      <div className={colorClass}>
        {priceFormatted}
      </div>
      <div className="text-right text-gray-300">
        {sizeFormatted}
      </div>
      <div className="text-right text-gray-400">
        {totalFormatted}
      </div>
    </div>
  );
};

export function OrderBook() {
  const spread = computed(() => {
    const currentAsks = asks.value;
    const currentBids = bids.value;
    if (!currentAsks.length || !currentBids.length) return "0.00";
    return (currentAsks[currentAsks.length-1]!.price.value - currentBids[0]!.price.value).toFixed(2);
  });

  return (
    <div className="flex flex-col h-full bg-terminal-panel rounded-lg border border-terminal-border overflow-hidden">
      <div className="p-3 border-b border-terminal-border bg-slate-900/50 shrink-0">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Order Book (Signals)</h2>
      </div>
      
      <div className="grid grid-cols-3 gap-2 md:gap-4 px-3 py-2 text-[10px] md:text-xs text-gray-500 uppercase tracking-wider border-b border-terminal-border shrink-0">
        <div>Price (USD)</div>
        <div className="text-right">Size</div>
        <div className="text-right">Total</div>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col p-1 min-h-0">
        <div className="flex flex-col-reverse justify-end pb-2 border-b border-terminal-border/50">
          {asks.value.map((ask) => (
            <OrderRow key={ask.id} order={ask} />
          ))}
        </div>

        <div className="py-2 shrink-0 text-center text-base md:text-lg font-bold text-white tracking-widest bg-terminal-bg/30">
          Spread: {spread}
        </div>

        <div className="flex flex-col pt-2">
          {bids.value.map((bid) => (
            <OrderRow key={bid.id} order={bid} />
          ))}
        </div>
      </div>
    </div>
  );
}
