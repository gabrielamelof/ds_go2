import logo from '../assets/descendentes_logo.png';
import { useNavigate } from 'react-router-dom';

export function Inicial() {
  const navigate = useNavigate();

  return (
    <main className="inicial" role="main" aria-labelledby="page-title">
      <header>

        <img 
          src={logo} 
          className="logo" 
          alt="Logo do filme descendents" 
          aria-hidden="true" 
        />
      </header>

      <section>
        <button 
          onClick={() => navigate('/dsgo')} 
          className="entrar"
          aria-label="Botão para entrar no DescendentesGo"
        >
          Entrar
        </button>
      </section>
    </main>
  );
}
