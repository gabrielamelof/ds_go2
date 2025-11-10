export function MissaoCard({ missao, onIniciarMissao, concluida }) {
  const inventario = JSON.parse(localStorage.getItem('inventario')) || [];
  const concluidaLocal = inventario.some((f) => f.id === missao.id);

  const isConcluida = concluida !== undefined ? concluida : concluidaLocal
  return (
    // Traz as informações baseadas no id especidfico da missão escolhida pelo usuário
    <article className='missao-card' aria-labelledby={`titulo-${missao.id}`} aria-describedby={`descricao-${missao.id}`}>
      <h3 id={`titulo-${missao.id}`}>{missao.titulo}</h3>
      <p id={`descricao-${missao.id}`}>{missao.missao}</p>
      <button
        className="botao-missao"
        onClick={() => onIniciarMissao(missao)} 
        disabled={concluida}
        aria-disabled={concluida}
      >

        {isConcluida ? "Missão concluída" : "Iniciar Missão"}
      </button>
    </article>
  )
}
