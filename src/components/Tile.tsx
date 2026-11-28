import { forwardRef, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // shadcn's utility for merging class names

interface TileProps {
  num: number;
  onClick: () => void;
  onFocus?: () => void;
  isSolved: boolean;
  isFocused?: boolean;
}

interface NeonPalette {
  rgb: string;
  plinth: string;
  plinthDeep: string;
}

// Curated 8-color cyber-neon palette tuned for vivid distinction and crisp legibility
const TILE_PALETTES: Record<number, NeonPalette> = {
  1: { rgb: "0, 245, 255", plinth: "#007c91", plinthDeep: "#003f4d" },    // Electric Cyan
  2: { rgb: "255, 43, 214", plinth: "#911076", plinthDeep: "#4c063e" },   // Hot Magenta
  3: { rgb: "57, 255, 20", plinth: "#1d870a", plinthDeep: "#0d4204" },    // Volt Lime
  4: { rgb: "255, 190, 11", plinth: "#996b00", plinthDeep: "#523800" },   // Cyber Amber
  5: { rgb: "181, 92, 255", plinth: "#63279c", plinthDeep: "#321152" },   // Hyper Violet
  6: { rgb: "255, 94, 26", plinth: "#9c3208", plinthDeep: "#521803" },    // Plasma Orange
  7: { rgb: "56, 163, 255", plinth: "#145799", plinthDeep: "#092c4f" },   // Laser Blue
  8: { rgb: "255, 31, 109", plinth: "#940c3c", plinthDeep: "#4d051f" },   // Neon Crimson
};

function getTilePalette(num: number): NeonPalette {
  if (TILE_PALETTES[num]) return TILE_PALETTES[num];
  const fallbackIndex = (Math.abs(Math.trunc(num)) % 8) + 1;
  return TILE_PALETTES[fallbackIndex];
}

export const Tile = forwardRef<HTMLDivElement, TileProps>(
  ({ num, onClick, onFocus, isSolved, isFocused = false }, ref) => {
    const isEmpty = num === 0;
    const palette = getTilePalette(num);
    const tileOrder = Math.min(8, Math.max(1, Math.trunc(Math.abs(num)) || 1));

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        onClick();
      }
    };

    const tileStyle: CSSProperties = {
      ["--tile-rgb" as string]: palette.rgb,
      ["--tile-plinth" as string]: palette.plinth,
      ["--tile-plinth-deep" as string]: palette.plinthDeep,
      ["--tile-order" as string]: String(tileOrder),
    };

    return (
      <motion.div
        ref={ref}
        layout // This is the magic prop for automatic animation!
        onClick={onClick}
        onFocus={onFocus}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        // Animate between these styles based on the 'isSolved' state
        animate={isSolved ? "solved" : "default"}
        style={tileStyle}
        className={cn(
          "tile-3d flex aspect-square select-none items-center justify-center border-2 bg-gray-200 text-4xl font-bold text-red-500 shadow-md md:text-5xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
          isEmpty
            ? "tile-empty cursor-default opacity-0" // The empty tile is invisible
            : "cursor-pointer hover:bg-gray-300 active:scale-95",
          isSolved && !isEmpty && "tile-solved",
          isFocused && !isEmpty && "tile-focused ring-2 ring-blue-500 ring-offset-2"
        )}
        // Define animation variants (victory wave runs via compositor-only CSS)
        variants={{
          default: {},
          solved: {},
        }}
        transition={{
          duration: 0.18,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        {!isEmpty && num}
      </motion.div>
    );
  }
);

Tile.displayName = "Tile";
