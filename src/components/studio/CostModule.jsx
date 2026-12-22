import React from "react";
import styled, { keyframes } from "styled-components";
import { BUDGET, WORKERS, costRows, costTotal } from "../../data/tenderSim";

/* ─── Modulo de costos del ejercicio ───
   Una aplicacion aparte de Slack: lee el pliego por capitulos y deja mover la
   cantidad de trabajadores contra el presupuesto. */
const Module = styled.div`
  overflow: hidden;
  border: 1px solid var(--rule-solid);
  border-radius: 10px;
  background: var(--paper);

  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0 1rem;
    padding: 0.35rem clamp(1rem, 2.4vw, 1.75rem);
    border-bottom: 1px solid var(--rule-solid);
    font-weight: 500;
  }

  > header button {
    min-height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--accent-deep);
    font: inherit;
    font-size: 0.9375rem;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }

  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  > div {
    padding: clamp(1rem, 2.4vw, 1.75rem);
  }
`;

const Chapters = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;

  li {
    padding: 0.7rem 0.9rem;
    border: 1px solid var(--rule-solid);
    border-radius: 8px;
    line-height: 1.35;
  }

  span {
    display: block;
    font-size: 0.875rem;
    color: var(--ink-soft);
  }

  span.read {
    color: #17603a;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ReadButton = styled.button`
  min-height: 44px;
  margin-top: 1.25rem;
  padding: 0.4rem 1.25rem;
  border: 0;
  border-radius: 999px;
  background: var(--accent-deep);
  color: #fff;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
`;

const fade = keyframes`
  from { opacity: 0; }
`;

const Draft = styled.div`
  animation: ${fade} 240ms ease both;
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
      white-space: nowrap;
    }

    tbody .source {
      order: 3;
    }

    tbody .qty {
      order: 4;
      color: var(--ink-soft);
    }
  }

  @media (max-width: 360px) {
    font-size: 0.9375rem;

    tbody tr {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.15rem 0.5rem;
    }

    tbody th {
      flex: 1 1 0;
    }

    tbody .source {
      flex: 1 1 60%;
    }

    mark {
      padding: 0.1rem 0.4rem;
      font-size: 0.8125rem;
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

const Next = styled.div`
  margin-top: 1rem;
`;

const Note = styled.p`
  max-width: 72ch;
  margin-top: 0.9rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-soft);
`;

const CostModule = ({ t, status, ready, workers, onWorkers, onRead, onBack, children }) => {
  const total = costTotal(workers);
  const over = total > BUDGET;

  return (
    <Module role="region" aria-label={t.costApp}>
      <header>
        <p>{t.costApp}</p>
        <button type="button" onClick={onBack}>
          {t.back}
        </button>
      </header>
      <div>
        <p>{t.cost.intro}</p>
        <Chapters>
          {t.cost.chapters.map((chapter) => (
            <li key={chapter}>
              {chapter}
              <span className={status}>{t.cost[status]}</span>
            </li>
          ))}
        </Chapters>
        {status === "waiting" && (
          <ReadButton type="button" data-react onClick={onRead}>
            {t.go.read}
          </ReadButton>
        )}
        {ready && (
          <Draft>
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
                onChange={(e) => onWorkers(Number(e.target.value))}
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
            {children && <Next>{children}</Next>}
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
          </Draft>
        )}
      </div>
    </Module>
  );
};

export default CostModule;
