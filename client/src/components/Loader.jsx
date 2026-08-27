import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { useAtom } from "jotai";
import { itemsAtom } from "./SocketManager";

export const Loader = ({ loaded }) => {
  const { progress } = useProgress();
  const [items] = useAtom(itemsAtom);
  const [loadingSeconds, setLoadingSeconds] = useState(0);
  const isLoading = progress !== 100 && !loaded;

  useEffect(() => {
    if (!isLoading) return undefined;

    const timer = setInterval(() => {
      setLoadingSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isLoading]);

  const loadingMessage =
    loadingSeconds >= 15
      ? "Your space is taking a moment"
      : progress < 25
        ? "Setting up your home"
        : progress < 65
          ? "Preparing your rooms"
          : progress < 95
            ? "Opening your shared space"
            : "Welcome home";

  return (
    <div className="fixed inset-0 grid place-items-center pointer-events-none select-none">
      <div
        className={`absolute inset-0 bg-slate-950/35 backdrop-blur-[2px] transition-opacity duration-700 ${
          isLoading ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`relative w-[min(86vw,24rem)] text-center transition-opacity duration-700 ${
          isLoading ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* App Name */}
        <h1 className="font-sans font-bold text-3xl sm:text-5xl text-white tracking-wide [text-shadow:0_2px_10px_rgba(15,23,42,0.65)]">
          Virtual Spaces
        </h1>

        {/* Loading Bar */}
        <div className="relative w-full h-3 mt-8 mx-auto border-2 border-white/90 bg-transparent rounded-none overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full rounded-none bg-white transition-[width] duration-300"
            style={{ width: `${!items ? 0 : progress}%` }}
          />
        </div>

        {/* Percentage */}
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/90 font-semibold">
          {loadingMessage}
        </p>
        <p className="mt-2 text-sm text-white/75 font-medium">
          {Math.floor(progress)}%
        </p>
      </div>
    </div>
  );
};