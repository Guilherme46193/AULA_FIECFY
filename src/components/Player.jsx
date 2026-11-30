import { useState } from "react";

function Player({ volume, onVolumeChange }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <footer className="z-10 mx-2 mb-2 grid min-h-20 grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl border border-white/5 bg-[#071426] px-4 py-3 text-white sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div
          aria-hidden="true"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-linear-to-br from-blue-500 to-indigo-800 text-xl shadow-lg sm:h-14 sm:w-14"
        >
          <span>♫</span>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">Máquina do Tempo</p>
          <p className="truncate text-xs text-zinc-400">Matuê</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Faixa anterior"
            className="hidden text-zinc-400 transition hover:text-white sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M6 5h2v14H6zm3 7 10 7V5z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={isPlaying ? "Pausar" : "Reproduzir"}
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#071426] transition hover:scale-105 hover:bg-blue-100"
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="m8 5 12 7-12 7z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Próxima faixa"
            className="hidden text-zinc-400 transition hover:text-white sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M16 5h2v14h-2zM5 5v14l10-7z" />
            </svg>
          </button>
        </div>
        <div className="flex w-[min(38vw,24rem)] items-center gap-2 text-[10px] tabular-nums text-zinc-500 sm:gap-3 sm:text-xs">
          <span>0:00</span>
          <div
            role="progressbar"
            aria-label="Progresso da música"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="0"
            className="h-1 flex-1 overflow-hidden rounded-full bg-[#18304c]"
          >
            <div className="h-full w-0 rounded-full bg-blue-400" />
          </div>
          <span>3:32</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="hidden h-4 w-4 fill-none stroke-zinc-400 stroke-2 sm:block">
          <path d="M4 9v6h4l5 4V5L8 9H4zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14" />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          aria-label="Volume"
          aria-valuetext={`${Math.round(volume * 100)}%`}
          className="h-1 w-14 cursor-pointer accent-blue-400 sm:w-24"
        />
      </div>
    </footer>
  );
}

export default Player;
