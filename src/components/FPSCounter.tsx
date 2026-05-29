import { useEffect } from "preact/hooks";
import { signal } from "@preact/signals";

const fps = signal(0);

export function FPSCounter() {
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationFrameId: number;

    const measureFPS = () => {
      const now = performance.now();
      frameCount++;
      
      if (now - lastTime >= 1000) {
        fps.value = Math.round((frameCount * 1000) / (now - lastTime));
        frameCount = 0;
        lastTime = now;
      }
      
      animationFrameId = requestAnimationFrame(measureFPS);
    };

    animationFrameId = requestAnimationFrame(measureFPS);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="flex items-center space-x-2 bg-terminal-panel px-3 py-1 rounded border border-terminal-border">
      <span className="text-xs text-gray-400">FPS</span>
      {/* Notice how we pass the signal directly. Preact binds this directly to the DOM! */}
      <span className="text-green-400 font-bold">{fps}</span>
    </div>
  );
}
