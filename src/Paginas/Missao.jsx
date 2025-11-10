import { useState } from "react";
import { missoes } from '../Dados/dadosMissao';
import { MissaoCard } from '../Componentes/MissaoCard';
import { MissaoModal } from '../Componentes/MissaoModal';

export function Missao() {
  const [missaoSelecionada, setMissaoSelecionada] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const concluirMissao = (id) => {
    const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    const m = missoes.find((ms)=> ms.id === id);
    
    const figurinha = {
      id: m.id,
      nome: m.titulo || `Figurinha ${m.id}`,
      imagem: m.figura || '/src/assets/figurinhas/trofeu.png'
    }

    if(!inventario.some((f) => f.id === id)){
      inventario.push(figurinha);
      localStorage.setItem("inventario", JSON.stringify(inventario))
    }

    setMissaoSelecionada(null);
    setRefresh((r)=> r + 1);
  };

  // Monta uma lista com todos os cards de missao
  return (
    <section className='conteiner' aria-labelledby="titulo-missoes">
      <h2 id="titulo-missoes">Missões</h2>

      <ul className="missoes-grid" role="list">
        {missoes.map((m) => (
          <li key={ `${m.id} - ${refresh}`}>
            <MissaoCard
              missao={m}
              onIniciarMissao={setMissaoSelecionada}
              // concluida={missoesConcluidas.includes(m.id)}
            />
          </li>
        ))}
      </ul>

      {missaoSelecionada && (
        <MissaoModal
          missao={missaoSelecionada}
          onClose={() => setMissaoSelecionada(null)}
          onConcluir={concluirMissao}
          aria-labelledby="modal-titulo"
          aria-describedby="modal-descricao"
        />
      )}
    </section>
  );
}
