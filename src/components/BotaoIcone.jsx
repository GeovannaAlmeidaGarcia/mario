export default function BotaoIcone({ 
    questao,
    onOpen,
    locked,
    solved
}) {
    const dialogId = `dialog-${questao.id}`
    const baseIcon = questao.icon ?? "sun.png"
    const icon = locked ? "lock.png" : solved ? "check.png" : baseIcon;

    const aria = locked 
    ? `${questao.titulo} (bloqueada, resolva a anterior)` 
    : solved 
    ? `${questao.titulo} (resolvida)` 
    : `${questao.titulo} {disponível}`

    return (
        <li className="icon-grid-item">
            <button 
                type="button" 
                className={`icon-button${ locked? " icon-button--locked" : ""} ${solved ? " icon-button--solved" : ""}`}  
                aria-haspopup="dialog"
                aria-controls={dialogId}
                aria-label={aria}
                onClick={() => onOpen(questao)}
                disabled={locked}
                aria-disabled={locked || undefined}  
            >
                <img src={icon} className="icon-button-img" aria-hidden="true" alt={`Essa imagem é um ícone ${icon}`}/>
                <span className="visually-hidden">{questao.titulo}</span>
            </button>
        </li>
    )
}