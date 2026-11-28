import { useState, useEffect, useRef } from "react";
import { Tile } from "./Tile";

interface PuzzleBoardProps {
  board: number[];
  onTileClick: (index: number) => void;
  isSolved: boolean;
}

const SOCKET_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export function PuzzleBoard({ board, onTileClick, isSolved }: PuzzleBoardProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Number of the tile that should keep focus after it moves
  const pendingFocusNum = useRef<number | null>(null);

  useEffect(() => {
    const num = pendingFocusNum.current;
    if (num === null) return;
    pendingFocusNum.current = null;
    const newIndex = board.indexOf(num);
    if (newIndex !== -1) {
      setFocusedIndex(newIndex);
      tileRefs.current[newIndex]?.focus();
    }
  }, [board]);

  // Initialize tile refs array
  useEffect(() => {
    tileRefs.current = tileRefs.current.slice(0, board.length);
  }, [board.length]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (focusedIndex === null) return;

    const cols = 3;
    let newIndex = focusedIndex;

    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        newIndex = Math.max(0, focusedIndex - cols);
        break;
      case 'ArrowDown':
        event.preventDefault();
        newIndex = Math.min(board.length - 1, focusedIndex + cols);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        newIndex = Math.max(0, focusedIndex - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        newIndex = Math.min(board.length - 1, focusedIndex + 1);
        break;
      case 'Enter':
        event.preventDefault();
        handleTileClick(focusedIndex);
        return;
      case 'Tab':
        // Let default tab behavior handle focus
        return;
      default:
        return;
    }

    if (newIndex !== focusedIndex) {
      setFocusedIndex(newIndex);
      tileRefs.current[newIndex]?.focus();
    }
  };

  // Handle tile click
  const handleTileClick = (index: number) => {
    setFocusedIndex(index);
    // Only track focus for valid moves (tile adjacent to the empty slot)
    const emptyIndex = board.indexOf(0);
    const adjacent =
      Math.abs(Math.floor(index / 3) - Math.floor(emptyIndex / 3)) +
        Math.abs((index % 3) - (emptyIndex % 3)) === 1;
    if (adjacent) pendingFocusNum.current = board[index];
    onTileClick(index);
  };

  // Handle tile focus
  const handleTileFocus = (index: number) => {
    setFocusedIndex(index);
  };

  // Handle board focus to enable keyboard navigation
  const handleBoardFocus = () => {
    if (focusedIndex === null) {
      // Focus on first non-empty tile, or first tile if all are empty
      const firstNonEmptyIndex = board.findIndex(num => num !== 0);
      const initialFocus = firstNonEmptyIndex !== -1 ? firstNonEmptyIndex : 0;
      setFocusedIndex(initialFocus);
      tileRefs.current[initialFocus]?.focus();
    }
  };

  return (
    <div
      ref={boardRef}
      data-solved={isSolved ? "true" : "false"}
      className="board-3d w-full p-3 sm:p-4"
      onKeyDown={handleKeyDown}
      onFocus={handleBoardFocus}
      tabIndex={0}
    >
      {/* Decorative 3D chassis corner pins */}
      <span className="chassis-bolt chassis-bolt-tl" aria-hidden="true" />
      <span className="chassis-bolt chassis-bolt-tr" aria-hidden="true" />
      <span className="chassis-bolt chassis-bolt-bl" aria-hidden="true" />
      <span className="chassis-bolt chassis-bolt-br" aria-hidden="true" />

      <div className="board-well relative rounded-xl p-2 sm:p-2.5">
        {/* Static recessed 3D socket bays revealed beneath the empty slot */}
        <div
          className="board-sockets pointer-events-none absolute inset-0 grid grid-cols-3 gap-2.5 p-2 sm:gap-3.5 sm:p-2.5"
          aria-hidden="true"
        >
          {SOCKET_INDICES.map((slot) => (
            <div key={slot} className="board-socket aspect-square" />
          ))}
        </div>

        {/* Active 3x3 puzzle tile grid */}
        <div className="board-grid relative z-10 grid w-full grid-cols-3 gap-2.5 sm:gap-3.5">
          {board.map((num, index) => (
            <Tile
              key={index}
              ref={(el) => { tileRefs.current[index] = el; }}
              num={num}
              onClick={() => handleTileClick(index)}
              onFocus={() => handleTileFocus(index)}
              isSolved={isSolved}
              isFocused={focusedIndex === index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
