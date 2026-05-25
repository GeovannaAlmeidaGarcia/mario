import { useEffect, useMemo, useState } from "react";
import questoes from "../../public/data/questoes.json";
import QuestionDialog from "../components/QuestionDialog";
import Mapa from "../components/Mapa";
import Inventario from "../components/Inventario";

import "./Game.css";

// Tela principal das questões do mapa
export default function QuestoesTela() {

    // Guarda a questão atualmente selecionada
    const [selecionado, setSelecionado] =
        useState(null);

    // Controla até qual questão esta desbloqueada
    const [trancadaIndex, setTrancadaIndex] =
        useState(0);

    // Salva as questões resolvidas no localStorage
    const [resolvidas, setResolvidas] =
        useState(() => {

            const saved =
                localStorage.getItem("resolvidas");

            return saved
                ? new Set(JSON.parse(saved))
                : new Set();

        });

    // Estado das pistas usadas no drag drop
    const [pistas, setPistas] = useState([
        "A",
        "DO",
        "TESOURO",
        "VENTURA",
        "FINAL"
    ]);

    // Ordem correta das pistas
    const ordemCorreta = [
        "A",
        "VENTURA",
        "DO",
        "TESOURO",
        "FINAL"
    ];

    // Verifica se o enigma foi resolvido
    const enigmaResolvido =
        JSON.stringify(pistas) ===
        JSON.stringify(ordemCorreta);

    // Atualiza o localStorage sempre que resolver questões
    useEffect(() => {

        localStorage.setItem(
            "resolvidas",
            JSON.stringify([...resolvidas])
        );

    }, [resolvidas]);

    // Total de questões existentes
    const total = questoes.length;

    // Abre o modal da questão
    const handleOpen = (q) =>
        setSelecionado(q);

    // Fecha o modal
    const handClose = () =>
        setSelecionado(null);

    // Calcula o progresso do jogador
    const progress = useMemo(() => {

        const solucao =
            resolvidas.size;

        return {
            solucao,
            total,

            // Percentual concluido
            percent: Math.round(
                (solucao / total) * 100
            )
        };

    }, [resolvidas, total]);

    // Libera novas questões depois acertar uma resposta
    const handleCorrect = (id) => {

        setResolvidas((prev) => {

            const next = new Set(prev);

            next.add(id);

            return next;

        });

        // Descobre índice da questão atual
        const idx = questoes.findIndex(
            (q) => q.id === id
        );

        // Libera próxima questão
        if (
            idx > -1 &&
            idx < questoes.length - 1
        ) {

            setTrancadaIndex((prev) =>
                Math.max(prev, idx + 1)
            );

        }
    };

    return (

        <main className="questoes">

            <header className="q-header">

                <h1 className="q-title">
                    Caça ao Tesouro
                </h1>

                <p className="q-subtitle">
                    Explore o mapa e descubra
                    os tesouros
                </p>

            </header>

            {/*barra de progresso */}
            <section className="progress">

                <div className="progress-track">

                    <div
                        className="progress-bar"
                        style={{
                            width:
                                `${progress.percent}%`
                        }}
                    ></div>

                </div>

                <span className="progress-label">

                    {progress.solucao}/
                    {progress.total}

                </span>

            </section>

            {/*componente do mapa */}
            <Mapa
                pontos={questoes}
                onOpen={handleOpen}
                resolvidas={resolvidas}
                trancadaIndex={trancadaIndex}
            />

            {/* parte inventário */}
            <section className="inventario">

                <h2 className="inventario-title">
                    Inventário de Pistas
                </h2>

                {/* Drag drop das pistas */}
                <Inventario
                    pistas={pistas}
                    setPistas={setPistas}
                />

                {/* Resultado do enigma */}
                <div className="resultado-enigma">

                    {enigmaResolvido ? (

                        <p className="acerto">
                            ✅ Enigma resolvido!
                        </p>

                    ) : (

                        <p className="erro">
                            ❌ Organize as pistas
                            corretamente
                        </p>

                    )}

                </div>

            </section>

            {/* Modal da questão */}
            {selecionado && (

                <QuestionDialog
                    questoes={selecionado}
                    index={questoes.findIndex(
                        (q) =>
                            q.id === selecionado.id
                    )}
                    total={total}
                    onClose={handClose}
                    onCorrect={handleCorrect}
                />

            )}

            {/*final do jogo */}
            {progress.solucao === total &&
                enigmaResolvido && (

                    <section className="final">

                        <h2>
                            Você encontrou
                            o tesouro!
                        </h2>

                        <p>
                            A aventura terminou 🏆
                        </p>

                    </section>

                )}

        </main>

    );
}
