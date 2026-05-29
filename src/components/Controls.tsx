import { computed } from "@preact/signals";
import { configRowCount, configUpdateInterval, configBatchSize, toggleEngineState, engineRunning } from "../store";

export function Controls() {
  const updatesPerSec = computed(() => Math.round(1000 / configUpdateInterval.value));
  const totalNodes = computed(() => configRowCount.value * 2);

  return (
    <div className="bg-terminal-panel p-4 rounded-lg border border-terminal-border shadow-lg w-full shrink-0">
      <h1 className="text-xl md:text-2xl font-bold text-white mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        High-Frequency UI
      </h1>
      <p className="text-xs text-gray-400 mb-4">
        Demonstrating Preact Signals bypassing Virtual DOM diffing. Modify settings to stress test.
      </p>
      
      <div className="flex flex-col gap-4 text-[10px] md:text-sm text-gray-300 bg-terminal-bg p-3 md:p-4 rounded border border-terminal-border/50">
        {/* Interval Slider */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono">
            <span>Interval: {configUpdateInterval}ms</span>
            <span className="text-white">~{updatesPerSec} ticks/s</span>
          </div>
          <input 
            type="range" min="1" max="250" value={configUpdateInterval.value} 
            onInput={(e) => configUpdateInterval.value = Number(e.currentTarget.value)}
            className="accent-emerald-500 w-full"
          />
        </div>

        {/* Batch Size Slider */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono">
            <span>Items per Tick:</span>
            <span className="text-white">{configBatchSize}</span>
          </div>
          <input 
            type="range" min="1" max="5000" value={configBatchSize.value} 
            onInput={(e) => configBatchSize.value = Number(e.currentTarget.value)}
            className="accent-blue-500 w-full"
          />
        </div>

        {/* Row Count Slider */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono">
            <span>Rows per Side: {configRowCount}</span>
            <span className="text-white">{totalNodes} Total</span>
          </div>
          <input 
            type="range" min="10" max="1000" step="10" value={configRowCount.value} 
            onInput={(e) => configRowCount.value = Number(e.currentTarget.value)}
            className="accent-purple-500 w-full"
          />
        </div>
      </div>

      <button 
        onClick={toggleEngineState}
        className={`mt-4 w-full py-3 px-4 rounded font-bold uppercase tracking-wide transition-colors ${
          engineRunning.value 
            ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
            : 'bg-green-500/20 text-green-400 border border-green-500/50 hover:bg-green-500/30'
        }`}
      >
        {engineRunning.value ? 'Stop Engine' : 'Start Engine'}
      </button>
    </div>
  );
}
