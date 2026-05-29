import { OrderBook } from "./components/OrderBook";
import { FPSCounter } from "./components/FPSCounter";
import { TickerTape } from "./components/TickerTape";
import { Controls } from "./components/Controls";

export function App() {
  return (
    <div className="flex flex-col min-h-[100dvh] lg:h-[100dvh] w-full bg-terminal-bg font-mono">
      <TickerTape />
      
      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden p-2 md:p-4 gap-4">
        {/* Left Panel: Configuration & Stats */}
        <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0 lg:max-h-full lg:overflow-visible">
          <Controls />
          <div className="mt-auto hidden lg:block">
            <FPSCounter />
          </div>
        </div>

        {/* Right Panel: The Dashboard */}
        <div className="flex-1 w-full lg:max-w-[800px] lg:mx-auto shadow-2xl flex flex-col min-h-[600px] lg:min-h-0 relative">
          <OrderBook />
          {/* Mobile FPS Counter overlay */}
          <div className="lg:hidden absolute bottom-2 right-2 opacity-80 pointer-events-none">
            <FPSCounter />
          </div>
        </div>
      </div>
    </div>
  );
}
