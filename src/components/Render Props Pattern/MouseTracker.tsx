import {  useState } from "react";
import type { ReactNode,  } from "react";

type Position = {
  x: number;
  y: number;
};

type MouseTrackerProps = {
  children: (position: Position) => ReactNode;
};

export const MouseTracker: React.FC<MouseTrackerProps> = ({ children }) => {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      className="h-96 border-4 border-dashed border-pink-500 rounded-2xl cursor-crosshair overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {children(position)}
    </div>
  );
};
