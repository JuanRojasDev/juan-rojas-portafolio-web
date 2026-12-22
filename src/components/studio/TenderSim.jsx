import React, { useCallback, useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "./SmoothScroll";
import { BUDGET, WORKERS, costRows, costTotal, tenderSim } from "../../data/tenderSim";

/* ─── Ejercicio de licitacion ───
   Un proceso de ejemplo que avanza solo cuando la persona interactua:
   decidir, leer, comprobar, costear y preparar. */
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

const appear = keyframes`
  from { opacity: 0; transform: translateY(8px); }
`;

const fade = keyframes`
  from { opacity: 0; }
`;

const entrance = css`
  animation: ${appear} 260ms ${EASE} both;

  @media (prefers-reduced-motion: reduce) {
    animation: ${fade} 160ms ease both;
  }
`;

const Frame = styled.div`
  display: grid;
  grid-template-columns: minmax(13rem, 1fr) 2.6fr;
  border: 1px solid var(--rule-solid);
  border-radius: 10px;
  scroll-margin-top: 6rem;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Rail = styled.ol`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 0;
  padding: clamp(1rem, 2vw, 1.75rem);
  border-right: 1px solid var(--rule-solid);

  button {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 0 0.85rem;
    width: 100%;
    min-height: 60px;
    padding: 0.4rem 0;
    border: 0;
    background: none;
    color: var(--ink);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  button:disabled {
    color: var(--ink-soft);
    cursor: default;
  }

  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 6px;
  }

  .mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--rule-solid);
    border-radius: 50%;
    font-size: 0.9375rem;
    font-variant-numeric: tabular-nums;
    transition: background-color 200ms ease, color 200ms ease;
  }

  [aria-current] .mark {
    border-color: var(--ink);
    background: var(--ink);
    color: var(--paper-on-ink);
  }

  .name {
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.3;
  }

  .outcome {
    display: block;
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--ink-soft);
  }

  /* En celular quedan los numeros; el nombre del paso va en el titulo */
  @media (max-width: 860px) {
    flex-direction: row;
    justify-content: space-between;
    gap: 0;
    padding: 0.75rem clamp(0.5rem, 4vw, 1.75rem);
    border-right: 0;
    border-bottom: 1px solid var(--rule-solid);

    button {
      display: grid;
      grid-template-columns: 1fr;
      place-items: center;
      width: 100%;
      min-height: 44px;
      padding: 0;
    }

    .name {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    li {
      position: relative;
      flex: 1;
    }
  }
`;

const Panel = styled.div`
  min-width: 0;
  min-height: 34rem;
  padding: clamp(1.25rem, 3vw, 2.75rem);

  @media (max-width: 860px) {
    min-height: 0;
    padding: 1.5rem clamp(1rem, 5vw, 1.75rem) 1.75rem;
  }
`;

const Content = styled.div`
  ${entrance}

  h3 {
    margin-top: 0.4rem;
    font-size: var(--body-lg);
    font-weight: 500;
    line-height: 1.2;
    outline: none;
  }
`;

const Progress = styled.p`
  font-size: 0.9375rem;
  color: var(--ink-soft);
`;

const Lead = styled.p`
  max-width: 58ch;
  margin-top: 0.6rem;
  font-size: 1.0625rem;
  line-height: 1.5;
  color: var(--ink-soft);
`;

const Block = styled.div`
  margin-top: 1.5rem;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.5rem;
`;

const Action = styled.button`
  min-height: 48px;
  padding: 0 1.4rem;
  border: 1px solid ${({ $quiet }) => ($quiet ? "var(--rule-solid)" : "var(--ink)")};
  border-radius: 24px;
  background: ${({ $quiet }) => ($quiet ? "none" : "var(--ink)")};
  color: ${({ $quiet }) => ($quiet ? "var(--ink)" : "var(--paper-on-ink)")};
  font: inherit;
  font-weight: 450;
  cursor: pointer;
  transition: transform 160ms ${EASE}, background-color 200ms ease,
    border-color 200ms ease, color 200ms ease;

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  &:disabled {
    border-color: var(--rule-solid);
    background: var(--paper-warm);
    color: #55595c;
    cursor: not-allowed;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:disabled) {
      border-color: var(--accent-deep);
      background: var(--accent-deep);
      color: var(--paper-on-ink);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &:active:not(:disabled) {
      transform: none;
    }
  }
`;

const Message = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.45rem 1.25rem;
  margin: 0;
  padding: clamp(1rem, 2vw, 1.5rem);
  border-radius: 10px;
  background: #f5f5f5;
  font-size: 1rem;
  line-height: 1.45;

  dt {
    color: #5c6063;
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }

  /* En celular el dato va debajo de su nombre, a todo el ancho */
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 0;

    dt {
      font-size: 0.875rem;
    }

    dd + dt {
      margin-top: 0.6rem;
    }
  }
`;

const List = styled.ul`
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  border-top: 1px solid var(--rule);

  > li {
    padding: 0.9rem 0;
    border-bottom: 1px solid var(--rule);
  }
`;

const Done = styled.li`
  ${entrance}
  display: grid;
  grid-template-columns: 1.5rem 1fr;
  gap: 0 0.6rem;
  line-height: 1.4;

  &::before {
    content: "✓" / "";
    color: var(--accent-deep);
    font-weight: 600;
  }

  span {
    grid-column: 2;
    color: var(--ink-soft);
  }
`;

const Status = styled.p`
  margin-top: 1.25rem;
  max-width: 62ch;
  line-height: 1.5;

  &:empty {
    display: none;
  }
`;

const ChapterHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 48px;
  font-weight: 500;

  span {
    font-weight: 400;
    color: var(--ink-soft);
  }
`;

const Facts = styled.dl`
  ${entrance}
  display: grid;
  gap: 0.35rem;
  margin: 0.25rem 0 0.35rem;
  line-height: 1.45;

  > div {
    display: grid;
    grid-template-columns: minmax(8.5rem, 0.6fr) 1fr auto;
    gap: 0 1rem;
  }

  dt,
  small {
    color: var(--ink-soft);
  }

  dd {
    margin: 0;
  }

  small {
    font-size: 0.875rem;
    font-variant-numeric: tabular-nums;
  }

  .missing {
    grid-column: 2 / -1;
    justify-self: start;
    padding: 0.1rem 0.6rem;
    border-radius: 6px;
    background: #fff0d6;
    color: #6e4300;
  }

  @media (max-width: 560px) {
    gap: 0.7rem;

    > div {
      grid-template-columns: 1fr auto;
    }

    dt {
      grid-column: 1 / -1;
    }

    .missing {
      grid-column: 1 / -1;
    }
  }
`;

const Options = styled.fieldset`
  margin: 1.5rem 0 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: 0.6rem;
    padding: 0;
    font-weight: 500;
  }

  label {
    display: grid;
    grid-template-columns: 24px 1fr;
    align-items: center;
    gap: 0 0.85rem;
    min-height: 60px;
    padding: 0.6rem 0;
    border-top: 1px solid var(--rule);
    line-height: 1.4;
    cursor: pointer;
  }

  label:last-child {
    border-bottom: 1px solid var(--rule);
  }

  input {
    width: 22px;
    height: 22px;
    margin: 0;
    accent-color: var(--accent-deep);
    cursor: inherit;
  }

  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  small {
    display: block;
    font-size: 0.9375rem;
    color: var(--ink-soft);
  }

  label:has([aria-disabled="true"]) {
    cursor: default;
  }
`;

const Verdict = styled.b`
  ${entrance}
  display: block;
  font-size: 0.9375rem;
  font-weight: 500;
  color: ${({ $ok }) => ($ok ? "#17603a" : "#8f1d1d")};
`;

const Requirement = styled.div`
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  border-radius: 10px;
  background: #f5f5f5;
  line-height: 1.5;

  b {
    display: block;
    font-weight: 500;
  }
`;

const Slider = styled.div`
  margin-top: 1.5rem;

  label {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    font-weight: 500;
  }

  output {
    font-size: var(--body-lg);
    font-variant-numeric: tabular-nums;
  }

  input {
    display: block;
    width: 100%;
    height: 44px;
    margin: 0;
    accent-color: var(--accent-deep);
    cursor: pointer;
  }

  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 6px;
  }
`;

const Table = styled.table`
  width: 100%;
  margin-top: 1rem;
  border-collapse: collapse;
  font-size: 1rem;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 0.6rem 0.75rem 0.6rem 0;
    border-bottom: 1px solid var(--rule);
    font-weight: 400;
    text-align: left;
  }

  thead th {
    font-size: 0.875rem;
    color: var(--ink-soft);
  }

  .num {
    text-align: right;
  }

  td:last-child,
  thead th:last-child {
    padding: 0.6rem 0 0.6rem 0.75rem;
  }

  mark {
    display: inline-block;
    padding: 0.1rem 0.6rem;
    border-radius: 6px;
    background: #e3f3e9;
    color: #17603a;
    font-size: 0.875rem;
    white-space: nowrap;
  }

  mark.ai {
    background: #fff0d6;
    color: #6e4300;
  }

  /* En celular cada concepto ocupa dos renglones en vez de cuatro columnas */
  @media (max-width: 640px) {
    thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

    tbody tr {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 0.15rem 1rem;
      padding: 0.7rem 0;
      border-bottom: 1px solid var(--rule);
    }

    tbody th,
    tbody td,
    td:last-child {
      padding: 0;
      border: 0;
    }

    tbody .total {
      order: 2;
    }

    tbody .source {
      order: 3;
    }

    tbody .qty {
      order: 4;
      color: var(--ink-soft);
    }
  }
`;

const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-top: 1.25rem;
  padding: 1rem 1.25rem;
  border-radius: 10px;
  background: ${({ $over }) => ($over ? "#fde7e4" : "#e3f3e9")};
  color: ${({ $over }) => ($over ? "#8f1d1d" : "#17603a")};
  transition: background-color 200ms ease, color 200ms ease;

  p {
    font-size: 0.9375rem;
    line-height: 1.4;
  }

  strong {
    display: block;
    font-size: var(--body-lg);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
`;

const Note = styled.p`
  max-width: 72ch;
  margin-top: 0.9rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-soft);
`;

const FRESH = {
  step: 0,
  reached: 0,
  decision: null,
  acted: 0,
  chapters: {},
  picked: [],
  compared: false,
  workers: WORKERS.start,
  tasks: [],
};

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TenderSim = ({ language }) => {
  const t = tenderSim[language];
  const [state, setState] = useState(FRESH);
  const frameRef = useRef(null);
  const titleRef = useRef(null);
  const timers = useRef([]);
  const moved = useRef(false);
  const touched = useRef(false);

  const patch = useCallback(
    (next) =>
      setState((prev) => ({
        ...prev,
        ...(typeof next === "function" ? next(prev) : next),
      })),
    []
  );

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, reduced() ? 0 : ms));
  };

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  // El panel cambia de alto: los revelados de mas abajo necesitan recalcularse
  useEffect(() => {
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    });
    observer.observe(frameRef.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Al cambiar de paso: foco en el titulo y, si quedo fuera de vista, subir
  useEffect(() => {
    if (!moved.current) return;
    titleRef.current.focus({ preventScroll: true });
    const { top } = titleRef.current.getBoundingClientRect();
    if (top > 80 && top < window.innerHeight * 0.6) return;
    const lenis = getLenis();
    // Con scrollY y no con el elemento: Lenis calcula desde su propia posicion,
    // que queda atrasada cuando el tabulador mueve la pagina
    const y = window.scrollY + frameRef.current.getBoundingClientRect().top - 96;
    if (lenis) lenis.scrollTo(y, { duration: 0.7 });
    else window.scrollTo(0, y);
  }, [state.step]);

  // Si el boton que se pulso desaparece, el foco pasa a la accion siguiente
  useEffect(() => {
    if (!touched.current || document.activeElement !== document.body) return;
    const next = frameRef.current.querySelector("[data-primary]:not(:disabled)");
    if (!next) return;
    next.focus({ preventScroll: true });
    if (next.matches(":focus-visible")) next.scrollIntoView({ block: "nearest" });
  }, [state]);

  const goTo = (step) => {
    moved.current = true;
    patch((prev) => ({ step, reached: Math.max(prev.reached, step) }));
  };

  const restart = () => {
    clearTimers();
    moved.current = true;
    setState(FRESH);
  };

  const accept = () => {
    patch({ decision: "yes", acted: 0 });
    t.decide.actions.forEach((_, i) =>
      later(() => patch({ acted: i + 1 }), 450 * (i + 1))
    );
  };

  const read = (ids) => {
    patch((prev) => ({
      chapters: {
        ...prev.chapters,
        ...Object.fromEntries(ids.map((id) => [id, "reading"])),
      },
    }));
    ids.forEach((id, i) =>
      later(
        () =>
          patch((prev) => ({ chapters: { ...prev.chapters, [id]: "done" } })),
        800 + i * 250
      )
    );
  };

  const toggle = (key, id) =>
    patch((prev) => ({
      [key]: prev[key].includes(id)
        ? prev[key].filter((x) => x !== id)
        : [...prev[key], id],
    }));

  const { step, reached, decision, acted, chapters, picked, compared, workers, tasks } = state;
  const total = costTotal(workers);
  const over = total > BUDGET;
  const pending = t.read.chapters.map((_, i) => i).filter((i) => !chapters[i]);
  const allRead = t.read.chapters.every((_, i) => chapters[i] === "done");
  const finished = tasks.length === t.prepare.tasks.length;
  const agrees = t.check.contracts.every(({ ok }, i) => ok === picked.includes(i));

  const outcomes = [
    t.decide.outcomeYes,
    t.read.outcome,
    t.check.outcome,
    t.cost.outcome(workers.toLocaleString(t.locale)),
    t.prepare.outcome,
  ];
  const isDone = (i) => (i === 4 ? finished : i < reached);

  const decide = () => {
    if (decision === "no") {
      return (
        <>
          <Status role="status">
            <strong>{t.decide.discarded}.</strong> {t.decide.discardedText}
          </Status>
          <Row>
            <Action type="button" data-primary onClick={() => patch({ decision: null })}>
              {t.decide.back}
            </Action>
          </Row>
        </>
      );
    }

    return (
      <>
        <Block>
          <Message>
            {t.message.map(([label, value]) => (
              <React.Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </React.Fragment>
            ))}
          </Message>
        </Block>
        {!decision && (
          <Row>
            <Action type="button" data-primary onClick={accept}>
              <span aria-hidden="true">👍 </span>
              {t.decide.yes}
            </Action>
            <Action type="button" $quiet onClick={() => patch({ decision: "no" })}>
              <span aria-hidden="true">❌ </span>
              {t.decide.no}
            </Action>
          </Row>
        )}
        {decision === "yes" && (
          <>
            <List aria-live="polite">
              {t.decide.actions.slice(0, acted).map(([name, detail]) => (
                <Done key={name}>
                  {name}
                  <span>{detail}</span>
                </Done>
              ))}
            </List>
            {acted < t.decide.actions.length ? (
              <Status>{t.decide.working}</Status>
            ) : (
              <Row>
                <Action type="button" data-primary onClick={() => goTo(1)}>
                  {t.decide.next}
                </Action>
              </Row>
            )}
          </>
        )}
      </>
    );
  };

  const reading = () => (
    <>
      <List aria-live="polite">
        {t.read.chapters.map(({ name, facts }, i) => (
          <li key={name}>
            <ChapterHead>
              {name}
              {!chapters[i] && (
                <Action
                  type="button"
                  $quiet
                  aria-label={t.read.sendLabel(name)}
                  onClick={() => read([i])}
                >
                  {t.read.send}
                </Action>
              )}
              {chapters[i] === "reading" && <span>{t.read.reading}</span>}
            </ChapterHead>
            {chapters[i] === "done" && (
              <Facts>
                {facts.map(([label, value, section]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    {value ? (
                      <>
                        <dd>{value}</dd>
                        <small>{section}</small>
                      </>
                    ) : (
                      <dd className="missing">{t.read.missing}</dd>
                    )}
                  </div>
                ))}
              </Facts>
            )}
          </li>
        ))}
      </List>
      <Status role="status">{allRead ? t.read.closing : ""}</Status>
      <Row>
        {allRead ? (
          <Action type="button" data-primary onClick={() => goTo(2)}>
            {t.next}
          </Action>
        ) : (
          <Action
            type="button"
            data-primary
            disabled={!pending.length}
            onClick={() => read(pending)}
          >
            {pending.length ? t.read.all : t.read.reading}
          </Action>
        )}
      </Row>
    </>
  );

  const checking = () => (
    <>
      <Requirement>
        <b>{t.check.requirement}</b>
        {t.check.requirementText}
      </Requirement>
      <Options>
        <legend>{t.check.legend}</legend>
        {t.check.contracts.map(({ name, when, ok, why }, i) => (
          <label key={name}>
            <input
              type="checkbox"
              checked={picked.includes(i)}
              aria-disabled={compared}
              onChange={() => !compared && toggle("picked", i)}
            />
            <span>
              {name}
              <small>{when}</small>
              {compared && (
                <Verdict $ok={ok}>
                  {ok ? t.check.ok : t.check.no}. {why}
                </Verdict>
              )}
            </span>
          </label>
        ))}
      </Options>
      <Status role="status">
        {compared ? `${agrees ? t.check.right : t.check.wrong} ${t.check.verify}` : ""}
      </Status>
      <Row>
        {compared ? (
          <Action type="button" data-primary onClick={() => goTo(3)}>
            {t.next}
          </Action>
        ) : (
          <Action
            type="button"
            disabled={!picked.length}
            onClick={() => patch({ compared: true })}
          >
            {t.check.compare}
          </Action>
        )}
      </Row>
    </>
  );

  const costing = () => (
    <>
      <Slider>
        <label htmlFor="sim-workers">
          {t.cost.slider}
          <output htmlFor="sim-workers">{workers}</output>
        </label>
        <input
          id="sim-workers"
          type="range"
          min={WORKERS.min}
          max={WORKERS.max}
          step={WORKERS.step}
          value={workers}
          onChange={(e) => patch({ workers: Number(e.target.value) })}
        />
      </Slider>
      <Summary $over={over}>
        <p>
          {t.cost.totalLabel}
          <strong>{t.money(total)}</strong>
          <span role="status">
            {over
              ? t.cost.over(t.money(total - BUDGET))
              : t.cost.under(t.money(BUDGET - total))}
          </span>
        </p>
        <p>
          {t.cost.budget}
          <strong>{t.money(BUDGET)}</strong>
        </p>
      </Summary>
      <Table>
        <thead>
          <tr>
            <th scope="col">{t.cost.concept}</th>
            <th scope="col" className="num">{t.cost.qty}</th>
            <th scope="col" className="num">{t.cost.total}</th>
            <th scope="col">{t.cost.source}</th>
          </tr>
        </thead>
        <tbody>
          {costRows(workers).map(({ id, qty, total: rowTotal, source }) => (
            <tr key={id}>
              <th scope="row">{t.cost.rows[id]}</th>
              <td className="num qty">{qty.toLocaleString(t.locale)}</td>
              <td className="num total">{t.money(rowTotal)}</td>
              <td className="source">
                <mark className={source}>{t.cost[source]}</mark>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Note>{t.cost.formula}</Note>
      <Row>
        <Action type="button" disabled={over} onClick={() => goTo(4)}>
          {over ? t.cost.blocked : t.next}
        </Action>
      </Row>
    </>
  );

  const preparing = () => (
    <>
      <Options>
        <legend>{t.prepare.legend}</legend>
        {t.prepare.tasks.map((task, i) => (
          <label key={task}>
            <input
              type="checkbox"
              checked={tasks.includes(i)}
              onChange={() => toggle("tasks", i)}
            />
            {task}
          </label>
        ))}
      </Options>
      <Status role="status">
        {finished && (
          <>
            <strong>{t.prepare.doneTitle}.</strong>{" "}
            {t.prepare.doneText(workers, t.money(total))}
          </>
        )}
      </Status>
      {finished && (
        <Row>
          <Action type="button" $quiet onClick={restart}>
            {t.restart}
          </Action>
        </Row>
      )}
    </>
  );

  const screens = [decide, reading, checking, costing, preparing];

  return (
    <>
      <Frame
        ref={frameRef}
        data-sim
        onClickCapture={() => {
          touched.current = true;
        }}
      >
        <Rail aria-label={t.rail}>
          {t.steps.map(({ name }, i) => (
            <li key={name}>
              <button
                type="button"
                disabled={i > reached}
                aria-current={i === step ? "step" : undefined}
                onClick={() => goTo(i)}
              >
                <span className="mark" aria-hidden="true">
                  {isDone(i) && i !== step ? "✓" : i + 1}
                </span>
                <span className="name">
                  {name}
                  {isDone(i) && <span className="outcome">{outcomes[i]}</span>}
                </span>
              </button>
            </li>
          ))}
        </Rail>
        <Panel>
          <Content key={step}>
            <Progress>{t.progress(step + 1, t.steps.length)}</Progress>
            <h3 ref={titleRef} tabIndex={-1}>
              {t.steps[step].title}
            </h3>
            <Lead>{t.steps[step].text}</Lead>
            {screens[step]()}
          </Content>
        </Panel>
      </Frame>
      <Note>{t.note}</Note>
    </>
  );
};

export default TenderSim;
