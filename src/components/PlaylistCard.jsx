import { useState } from "react";

function PlaylistCard({ title, description, imgurl, isPlaying, onTogglePlay }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="group min-w-0 rounded-2xl border border-white/10 bg-slate-950/55 p-3 transition duration-200 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-slate-900 hover:shadow-xl hover:shadow-sky-950/30 sm:p-4">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-800">
        {imgurl ? <img className="h-full w-full object-cover transition duration-300 group-hover:scale-105" src={imgurl} alt={`Capa de ${title}`} loading="lazy" /> : <div className="grid h-full place-items-center text-4xl text-slate-500">♪</div>}
      </div>
      <div className="min-w-0 pt-3">
        <h4 className="truncate font-semibold text-white" title={title}>{title}</h4>
        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400 sm:text-sm">{description}</p>
        <div className="mt-3 flex items-center gap-2">
          <button type="button" aria-label={`${isPlaying ? 'Pausar' : 'Reproduzir'} ${title}`} aria-pressed={isPlaying} onClick={onTogglePlay} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white shadow-lg shadow-sky-950/40 transition hover:scale-105 ${isPlaying ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-sky-500 hover:bg-sky-400'}`}>
            <span aria-hidden="true">{isPlaying ? 'II' : '▶︎'}</span>
          </button>
          <button type="button" aria-label={liked ? `Descurtir ${title}` : `Curtir ${title}`} aria-pressed={liked} onClick={() => setLiked(!liked)} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${liked ? "border-rose-400/40 bg-rose-500/15 text-rose-300" : "border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"}`}>
            <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default PlaylistCard;
