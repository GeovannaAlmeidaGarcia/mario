import { useEffect, useMemo, useState } from "react";
import questoes from "../../public/data/questoes.json"
import QuestionDialog from "../components/QuestionDialog";
import Mapa from "../components/Mapa";
import Inventario from "../components/Inventario";

import "./Game.css";

export default function QuestoesTela() {

    const [selecionado, setSelecionado] =
        useState(null);

    const [trancadaIndex, setTrancadaIndex] =
        useState(0);

    const [resolvidas, setResolvidas] =
        useState(() => {

            const saved =
                localStorage.getItem("resolvidas");

            return saved
                ? new Set(JSON.parse(saved))
                : new Set();

        });

    const [pistas, setPistas] = useState([
        "A",
        "DO",
        "TESOURO",
        "VENTURA",
        "FINAL"
    ]);

    const ordemCorreta = [
        "A",
        "VENTURA",
        "DO",
        "TESOURO",
        "FINAL"
    ];

    const enigmaResolvido =
        JSON.stringify(pistas) ===
        JSON.stringify(ordemCorreta);

    useEffect(() => {

        localStorage.setItem(
            "resolvidas",
            JSON.stringify([...resolvidas])
        );

    }, [resolvidas]);

    const total = questoes.length;

    const handleOpen = (q) =>
        setSelecionado(q);

    const handClose = () =>
        setSelecionado(null);

    const progress = useMemo(() => {

        const solucao =
            resolvidas.size;

        return {
            solucao,
            total,
            percent: Math.round(
                (solucao / total) * 100
            )
        };

    }, [resolvidas, total]);

    const handleCorrect = (id) => {

        setResolvidas((prev) => {

            const next = new Set(prev);

            next.add(id);

            return next;

        });

        const idx = questoes.findIndex(
            (q) => q.id === id
        );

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

            <Mapa
                pontos={questoes}
                onOpen={handleOpen}
                resolvidas={resolvidas}
                trancadaIndex={trancadaIndex}
            />

            <section className="inventario">

                <h2 className="inventario-title">
                    Inventário de Pistas
                </h2>

                <Inventario
                    pistas={pistas}
                    setPistas={setPistas}
                />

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