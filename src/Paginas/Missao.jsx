import { useState } from "react";
import { missoes } from '../Dados/dadosMissao';
import { MissaoCard } from '../Componentes/MissaoCard';
import { MissaoModal } from '../Componentes/MissaoModal';

export function Missao() {
  const [missaoSelecionada, setMissaoSelecionada] = useState(null);
  const [missoesConcluidas, setMissoesConcluidas] = useState([]);

  const concluirMissao = (id) => {
    setMissoesConcluidas((prev) => [...prev, id]);
    setMissaoSelecionada(null);
  };

  // Monta uma lista com todos os cards de missao
  return (
    <section className='conteiner' aria-labelledby="titulo-missoes">
      <h2 id="titulo-missoes">Missões</h2>

      <ul className="missoes-grid" role="list">
        {missoes.map((m) => (
          <li key={m.id}>
            <MissaoCard
              missao={m}
              onIniciarMissao={setMissaoSelecionada}
              concluida={missoesConcluidas.includes(m.id)}
            />
          </li>
        ))}
      </ul>

      {missaoSelecionada && (
        <MissaoModal
          missao={missaoSelecionada}
          onClose={() => setMissaoSelecionada(null)}
          onConcluir={() => concluirMissao(missaoSelecionada.id)}
          aria-labelledby="modal-titulo"
          aria-describedby="modal-descricao"
        />
      )}
    </section>
  );
}
