import { useEffect, useState } from 'react';
import Home from './Home.jsx';
import Login from './Login.jsx';
import Cadastro from './Cadastro.jsx';

function Routes() {
  const [pagina, setPagina] = useState(window.location.pathname);

  useEffect(() => {
    function atualizarPagina() {
      setPagina(window.location.pathname);
    }

    window.addEventListener('popstate', atualizarPagina);
    return () => window.removeEventListener('popstate', atualizarPagina);
  }, []);

  function irParaHome() {
    window.history.pushState({}, '', '/home');
    setPagina('/home');
  }

  function navegar(caminho) {
    window.history.pushState({}, '', caminho);
    setPagina(caminho);
  }

  if (pagina === '/home') {
    return (
      <Home onCadastro={() => navegar('/cadastro')} onLogin={() => navegar('/')} />
    );
  }

  if (pagina === '/cadastro') {
    return <Cadastro onCadastro={irParaHome} onLogin={() => navegar('/')} />;
  }

  return <Login onLogin={irParaHome} onCadastro={() => navegar('/cadastro')} />;
}

export default Routes;
