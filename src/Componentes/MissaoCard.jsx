export function MissaoCard({ missao, onIniciarMissao, concluida }) {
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
        {concluida ? "Missão concluída" : "Iniciar Missão"}
      </button>
    </article>
  )
}
