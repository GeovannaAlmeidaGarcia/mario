import BotaoIcone from "./BotaoIcone";

export default function GridIcones ({
    questions,
    onOpen,
    modalOpen,
    trancadaIndex,
    resolvidas
}) {
    return (
        <section
            className="icon-grid-container"
            aria-hidden={modalOpen || undefined}
            inert={modalOpen ? "":undefined}
        >
            <ul className="icon-grid">
                {questions.map((q, idx) => {
                    const locked = idx > trancadaIndex;
                    const resolvida = resolvidas.has(q.id)
                    return (
                        <BotaoIcone
                            key={q.id}
                            questao={q}
                            onOpen={onOpen}
                            locked={locked}
                            solved={resolvida}
                        />
                    )
                })}
            </ul>
        </section>
    )
}