import { useEffect, useRef, useState } from "react";
import Sidebar from "../components/Sidebar";
import Player from "../components/Player";
import Header from "../components/Header";
import PlaylistCard from "../components/PlaylistCard";
import Toast from "../components/Toast";
import { playlistData } from "../data/mockData";
import { searchTracks } from "../services/deezer";

function formatDuration(duration) {
  if (!Number.isFinite(duration) || duration < 0) return "--:--";
  const seconds = Math.floor(duration > 10_000 ? duration / 1_000 : duration);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function getCover(album) {
  return (
    album?.cover_xl ||
    album?.cover_big ||
    album?.cover_medium ||
    album?.cover_small ||
    album?.cover ||
    ""
  );
}

function Home({ onCadastro, onLogin }) {
  const searchInputRef = useRef(null);
  const [search, setSearch] = useState("");
  const [volume, setVolume] = useState(0.5);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [playingAlbum, setPlayingAlbum] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [likedTracks, setLikedTracks] = useState(() => {
    try {
      const savedTracks = JSON.parse(localStorage.getItem("fiecfy-liked-tracks") || "[]");
      return Array.isArray(savedTracks) ? savedTracks : [];
    } catch {
      return [];
    }
  });
  const [showLikedTracks, setShowLikedTracks] = useState(false);
  const [resultsFor, setResultsFor] = useState("");
  const [loadingTracks, setLoadingTracks] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [toast, setToast] = useState(null);
  const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");
  const filteredPlaylists = playlistData.filter((item) =>
    `${item.title} ${item.description}`
      .toLocaleLowerCase("pt-BR")
      .includes(normalizedSearch),
  );
  const isSearchLoading =
    normalizedSearch.length >= 2 &&
    (loadingTracks || resultsFor !== search.trim());

  useEffect(() => {
    localStorage.setItem("fiecfy-liked-tracks", JSON.stringify(likedTracks));
  }, [likedTracks]);

  useEffect(() => {
    const term = search.trim();
    if (term.length < 2) {
      let active = true;
      const clearTimeoutId = setTimeout(() => {
        if (!active) return;
        setTracks([]);
        setResultsFor("");
        setSearchError("");
        setLoadingTracks(false);
      }, 0);
      return () => {
        active = false;
        clearTimeout(clearTimeoutId);
      };
    }

    let active = true;
    const timeoutId = setTimeout(async () => {
      setLoadingTracks(true);
      setSearchError("");
      try {
        const results = await searchTracks(term);
        if (active) {
          setTracks(results);
          setResultsFor(term);
        }
      } catch (error) {
        if (active) {
          setTracks([]);
          setResultsFor(term);
          setSearchError(
            error.message || "Não foi possível realizar a pesquisa.",
          );
          setToast({
            message: error.message || "Não foi possível realizar a pesquisa.",
            type: "error",
          });
        }
      } finally {
        if (active) setLoadingTracks(false);
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [search]);

  return (
    <div className="flex h-screen flex-col bg-black text-white">
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          likedTracks={likedTracks}
          onHomeClick={() => {
            setShowLikedTracks(false);
            setSearch("");
          }}
          onLikedTracksClick={() => {
            setShowLikedTracks(true);
            setSearch("");
          }}
          onSearchClick={() => {
            const shouldOpen = !isSearchOpen;
            setIsSearchOpen(shouldOpen);
            if (shouldOpen)
              requestAnimationFrame(() => searchInputRef.current?.focus());
          }}
          onExploreClick={() => {
            setShowLikedTracks(false);
            setSearch("");
            document
              .getElementById("explorar-musicas")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        <main className="min-h-0 flex-1 overflow-y-auto scrollbar-hidden rounded-lg bg-[radial-gradient(ellipse_at_top,_#0B3B78_0%,_#061A35_40%,_#020B18_75%,_#000000_100%)] m-2 p-6">
          <Header
            searchValue={search}
            onSearchChange={setSearch}
            searchInputRef={searchInputRef}
            isSearchOpen={isSearchOpen}
            onCadastro={onCadastro}
            onLogin={onLogin}
          />
          {showLikedTracks && search.trim().length < 2 ? (
            <section aria-labelledby="musicas-curtidas" className="mb-8">
              <h2 id="musicas-curtidas" className="mb-4 text-2xl font-bold">
                Músicas curtidas
              </h2>
              {likedTracks.length === 0 ? (
                <p className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-zinc-300">
                  Você ainda não curtiu nenhuma música.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {likedTracks.map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      volume={volume}
                      liked
                      onToggleLike={() =>
                        setLikedTracks((current) =>
                          current.filter((item) => item.id !== track.id),
                        )
                      }
                    />
                  ))}
                </div>
              )}
            </section>
          ) : search.trim().length >= 2 ? (
            <section
              aria-live="polite"
              aria-labelledby="resultados-deezer"
              className="mb-8"
            >
              <h2 id="resultados-deezer" className="mb-4 text-2xl font-bold">
                Resultados para “{search.trim()}”
              </h2>
              {searchError && (
                <p role="status" className="mb-4 text-sm text-amber-300">
                  {searchError}
                </p>
              )}
              {isSearchLoading && (
                <div
                  aria-label="Carregando músicas"
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {Array.from({ length: 6 }, (_, index) => (
                    <div
                      key={`skeleton-${index}`}
                      className="flex animate-pulse gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="h-20 w-20 shrink-0 rounded-xl bg-white/10" />
                      <div className="flex flex-1 flex-col gap-3 py-2">
                        <div className="h-4 w-3/4 rounded bg-white/10" />
                        <div className="h-3 w-1/2 rounded bg-white/10" />
                        <div className="h-3 w-2/3 rounded bg-white/10" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {!isSearchLoading && !searchError && tracks.length === 0 && (
                <p className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-zinc-300">
                  Nenhuma música encontrada. Tente outro nome ou artista.
                </p>
              )}
              {!isSearchLoading && tracks.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {tracks.map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      volume={volume}
                      liked={likedTracks.some((item) => item.id === track.id)}
                      onToggleLike={() =>
                        setLikedTracks((current) =>
                          current.some((item) => item.id === track.id)
                            ? current.filter((item) => item.id !== track.id)
                            : [...current, track],
                        )
                      }
                    />
                  ))}
                </div>
              )}
            </section>
          ) : (
            <>
              <h2 className="mb-6 text-2xl font-bold">Seja bem vindo!</h2>
              <section aria-labelledby="albuns" className="mb-8">
                <h3 id="albuns" className="mb-4 text-lg font-bold sm:text-xl">
                  Álbuns
                </h3>
                <div
                  id="explorar-musicas"
                  className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                >
                  {filteredPlaylists.map((item) => (
                    <PlaylistCard
                      key={`${item.id}-${item.title}`}
                      description={item.description}
                      title={item.title}
                      imgurl={item.imgurl}
                      isPlaying={playingAlbum === item.id}
                      onTogglePlay={() =>
                        setPlayingAlbum(
                          playingAlbum === item.id ? null : item.id,
                        )
                      }
                    />
                  ))}
                  {filteredPlaylists.length === 0 && (
                    <p className="w-full text-zinc-400">
                      Nenhum resultado encontrado para “{search}”.
                    </p>
                  )}
                </div>
              </section>
            </>
          )}
        </main>
      </div>
      <Player volume={volume} onVolumeChange={setVolume} />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

function TrackCard({ track, liked, onToggleLike, volume }) {
  const cover = getCover(track.album);
  const audioRef = useRef(null);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewTime, setPreviewTime] = useState(0);
  const [previewDuration, setPreviewDuration] = useState(track.preview ? 30 : 0);

  function togglePreview() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setIsPreviewPlaying(false));
    } else {
      audio.pause();
    }
  }

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/55 p-4 transition hover:border-sky-400/40 hover:bg-slate-900">
      <div className="flex min-w-0 items-center gap-4">
        {cover ? (
          <img
            src={cover}
            alt={`Capa do &#193;lbum ${track.album?.title || "sem t&#237;tulo"}`}
            loading="lazy"
            className="h-20 w-20 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div
            aria-label="Capa indispon&#237;vel"
            className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-white/10 text-2xl text-zinc-400"
          >
            &#9835;
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">
            {track.title_short || track.title}
          </h3>
          <p className="truncate text-sm text-zinc-300">
            {track.artist?.name || "Artista indispon&#237;vel"}
          </p>
          <p className="truncate text-xs text-zinc-500">
            {track.album?.title || "&#193;lbum indispon&#237;vel"}
          </p>
        </div>
        <span className="shrink-0 text-xs tabular-nums text-zinc-400">
          {formatDuration(track.duration)}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-1 border-t border-white/10 pt-3 sm:gap-2">
        {track.preview ? (
          <>
            <audio
              ref={(audio) => {
                audioRef.current = audio;
                if (audio) audio.volume = volume;
              }}
              preload="none"
              src={track.preview}
              onPlay={() => setIsPreviewPlaying(true)}
              onPause={() => setIsPreviewPlaying(false)}
              onTimeUpdate={(event) => setPreviewTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setPreviewDuration(event.currentTarget.duration)}
              onEnded={() => {
                setIsPreviewPlaying(false);
                setPreviewTime(0);
              }}
              aria-label={`Pr&#233;via de ${track.title}`}
              className="sr-only"
            />
            <button
              type="button"
              onClick={togglePreview}
              aria-label={isPreviewPlaying ? "Pausar pr&#233;via" : "Reproduzir pr&#233;via"}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-500 text-white transition hover:bg-blue-400"
            >
              {isPreviewPlaying ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                  <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                  <path d="m8 5 12 7-12 7z" />
                </svg>
              )}
            </button>
            <span className="text-[9px] tabular-nums text-zinc-400 sm:text-[10px]">
              {formatDuration(previewTime)}
            </span>
            <input
              type="range"
              min="0"
              max={previewDuration || 30}
              step="0.1"
              value={Math.min(previewTime, previewDuration || 30)}
              onChange={(event) => {
                const time = Number(event.target.value);
                setPreviewTime(time);
                if (audioRef.current) audioRef.current.currentTime = time;
              }}
              aria-label={`Progresso da pr&#233;via de ${track.title}`}
              aria-valuetext={`${formatDuration(previewTime)} de ${formatDuration(previewDuration || 30)}`}
              className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-blue-950 accent-blue-500 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-400"
              style={{ background: `linear-gradient(to right, #3b82f6 ${(previewTime / (previewDuration || 30)) * 100}%, #172554 0)` }}
            />
            <span className="text-[9px] tabular-nums text-zinc-400 sm:text-[10px]">
              {formatDuration(previewDuration || 30)}
            </span>
          </>
        ) : (
          <span className="flex-1 text-xs text-zinc-500">
            Pr&#233;via indispon&#237;vel
          </span>
        )}
        <button
          type="button"
          aria-label={
            liked ? `Descurtir ${track.title}` : `Curtir ${track.title}`
          }
          aria-pressed={liked}
          onClick={onToggleLike}
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xl transition ${liked ? "border-rose-400/40 bg-rose-500/15 text-rose-300" : "border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"}`}
        >
          <span aria-hidden="true">{liked ? "\u2665" : "\u2661"}</span>
        </button>
      </div>
    </article>
  );
}

export default Home;
