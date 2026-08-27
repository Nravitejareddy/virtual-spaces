import { useProgress } from "@react-three/drei";
import { useAtom } from "jotai";
import { itemsAtom } from "./SocketManager";

export const Loader = ({ loaded }) => {
  const { progress } = useProgress();
  const [items] = useAtom(itemsAtom);

  return (
    <div className="fixed w-screen h-screen top-0 left-0 grid place-items-center pointer-events-none select-none">
      <div
        className={`text-center transition-opacity duration-700 ${
          progress === 100 || loaded ? "opacity-0" : ""
        }`}
      >
        {/* App Name */}
        <h1 className="font-extrabold text-5xl text-black tracking-wide">
          Virtual Spaces
        </h1>

        {/* Loading Bar */}
        <div className="relative w-80 h-3 mt-6 mx-auto bg-gray-300 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${!items ? 0 : progress}%` }}
          />
        </div>

        {/* Percentage */}
        <p className="mt-3 text-sm text-gray-700 font-medium">
          {Math.floor(progress)}%
        </p>
      </div>
    </div>
  );
};