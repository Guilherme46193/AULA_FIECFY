import { FaSpotify } from 'react-icons/fa';
import SearchBar from './SearchBar';

function Header({ searchValue, onSearchChange, searchInputRef, isSearchOpen, onCadastro, onLogin }) {
  return (
    <header className="sticky top-0 z-10 mb-8 flex min-h-20 items-center justify-between gap-6 border-b border-white/10 bg-[#071426]/85 px-6 py-4 backdrop-blur-xl max-sm:flex-wrap max-sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <FaSpotify className="h-10 w-10 shrink-0 text-blue-500" />

        <div>
          <p className="text-sm font-bold tracking-wide text-white">Bluefy</p>
          <p className="text-xs text-zinc-400">Seu app de músicas</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 justify-center max-sm:order-3 max-sm:basis-full">
        {isSearchOpen && (
          <div className="w-full max-w-md">
            <SearchBar
              value={searchValue}
              onChange={onSearchChange}
              inputRef={searchInputRef}
            />
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onCadastro}
          className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-blue-600 hover:text-white"
        >
          Inscrever-se
        </button>

        <button
          type="button"
          onClick={onLogin}
          className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-black/20 transition hover:bg-blue-600"
        >
          Entrar
        </button>
      </div>
    </header>
  );
}

export default Header;