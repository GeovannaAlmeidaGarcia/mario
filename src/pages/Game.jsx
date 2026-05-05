import { useMemo, useState } from "react"
import questoes from "../../public/data/questoes.json"
import GridIcones from "../components/GridIcones";
import QuestionDialog from "../components/questionDialog";
import "./Game.css"

export default function QuestoesTela(){
    const [selecionado, setSelecionado] = useState(null);
    const [trancadaIndex, setTrancadaIndex] = useState(0);
    const [resolvidas, setResolvidas] = useState(() => new Set());
    const total = questoes.length;

    const handleOpen = (q) => setSelecionado(q);
    const handClose = () => setSelecionado(null);

    const progress = useMemo(() => {
        const solucao = resolvidas.size;
        return {solucao, total, percent: Math.round((solucao / total) * 100)};
    }, [resolvidas, total]);

    const handleCorrect = (id) => {
        setResolvidas((prev) => {
            const next = new Set(prev);
            next.add(id);
            return next
        });
        const idx = questoes.findIndex((q) => q.id === id);
        if (idx > -1 && idx < questoes.length -1) {
            setTrancadaIndex((prev) => Math.max(prev, idx +1))
        }
    };

    return (
        <>
            <main className="questoes">
                <header className="q-header">
                    <h1 className="q-title">Caça ao Tesouro</h1>
                    <p className="q-subtitle">Clique no ícone para responder a pergunta</p>
                </header>

                <section className="progress">
                        <div className="progress-track">
                            <div
                            className="progress-bar"
                            style={{ width: `${progress.percent}%` }}
                            ></div>
                        </div>

                        <span className="progress-label">
                            {progress.solucao}/{progress.total}
                        </span>
                </section>
                <GridIcones
                    questions = {questoes}
                    onOpen = {handleOpen}
                    modalOpen = {Boolean(selecionado)}
                    trancadaIndex = {trancadaIndex}
                    resolvidas = {resolvidas}
                />

                {selecionado && (
                    <QuestionDialog
                        questoes = {selecionado}
                        index = {questoes.findIndex((q) => q.id === selecionado.id)}
                        total = {total}
                        onClose = { handClose}
                        onCorrect = {handleCorrect}
                    />
                )}
            </main>
        </>
    )
}