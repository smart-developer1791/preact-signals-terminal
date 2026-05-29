import { signal, computed, effect, type Signal, type ReadonlySignal } from "@preact/signals";

// Types
export interface Order {
  id: string;
  price: Signal<number>;
  size: Signal<number>;
  total: ReadonlySignal<number>;
  type: 'bid' | 'ask';
  trend: Signal<'up' | 'down' | 'none'>;
}

export interface TickerData {
  symbol: string;
  price: Signal<number>;
  change: Signal<number>;
}

// Configuration Signals (Reactive for UI controls)
export const configRowCount = signal(50);
export const configUpdateInterval = signal(16); // ~60fps
export const configBatchSize = signal(40);

// Generators
const randomSize = () => Math.random() * 5 + 0.1;

const createOrderRow = (basePrice: number, type: 'bid' | 'ask', id: number): Order => {
  const priceSig = signal(basePrice + (type === 'bid' ? -id * 0.5 : id * 0.5));
  const sizeSig = signal(randomSize());
  
  return {
    id: `${type}-${id}`,
    price: priceSig,
    size: sizeSig,
    total: computed(() => priceSig.value * sizeSig.value),
    type,
    trend: signal<'up' | 'down' | 'none'>('none')
  };
};

// State Signals (Hold the actual data arrays)
export const asks = signal<Order[]>([]);
export const bids = signal<Order[]>([]);
export const tickers = signal<TickerData[]>([]);

// Re-initialize data when row count changes
const initData = (rows: number) => {
  asks.value = Array.from({ length: rows }, (_, i) => createOrderRow(50000, 'ask', rows - i));
  bids.value = Array.from({ length: rows }, (_, i) => createOrderRow(49999, 'bid', i + 1));
  
  const symbols = [
    'BTC/USD', 'ETH/USD', 'SOL/USD', 'DOT/USD', 'LINK/USD', 
    'ADA/USD', 'AVAX/USD', 'DOGE/USD', 'MATIC/USD', 'LTC/USD', 
    'UNI/USD', 'ATOM/USD', 'XLM/USD', 'ALGO/USD', 'NEAR/USD'
  ];
  
  tickers.value = symbols.map((symbol) => {
    // Generate a reasonable base price based on string length to give variety
    const basePrice = symbol === 'BTC/USD' ? 50000 : symbol === 'ETH/USD' ? 3000 : Math.random() * 100 + 1;
    return { symbol, price: signal(basePrice), change: signal(0) };
  });
};

effect(() => {
  initData(configRowCount.value);
});

// Update Simulation Engine
export const engineRunning = signal(true);
let updateTimer: ReturnType<typeof setInterval> | null = null;

const tick = () => {
  const batch = configBatchSize.value;
  const rows = configRowCount.value;
  const currentAsks = asks.value;
  const currentBids = bids.value;
  const currentTickers = tickers.value;

  // Update random bids and asks
  for (let i = 0; i < batch; i++) {
    const isBid = Math.random() > 0.5;
    const targetArray = isBid ? currentBids : currentAsks;
    const rowIndex = Math.floor(Math.random() * rows);
    const row = targetArray[rowIndex];
    
    if (!row) continue;

    const oldPrice = row.price.peek();
    const newPrice = oldPrice + (Math.random() * 4 - 2);
    
    row.price.value = newPrice;
    row.size.value = randomSize();
    row.trend.value = newPrice > oldPrice ? 'up' : 'down';
  }

  // Update tickers occasionally
  if (Math.random() > 0.5) {
    const tickerIndex = Math.floor(Math.random() * currentTickers.length);
    const ticker = currentTickers[tickerIndex];
    if (!ticker) return;

    const oldPrice = ticker.price.peek();
    const newPrice = oldPrice * (1 + (Math.random() * 0.004 - 0.002));
    ticker.price.value = newPrice;
    ticker.change.value = ((newPrice - oldPrice) / oldPrice) * 100;
  }
};

export function startEngine() {
  if (updateTimer) clearInterval(updateTimer);
  updateTimer = setInterval(tick, configUpdateInterval.value);
  engineRunning.value = true;
}

export function stopEngine() {
  if (updateTimer) clearInterval(updateTimer);
  updateTimer = null;
  engineRunning.value = false;
}

export function toggleEngineState() {
  if (engineRunning.value) stopEngine();
  else startEngine();
}

// Restart engine automatically if interval changes and it was running
effect(() => {
  if (engineRunning.value) {
    startEngine();
  }
});
