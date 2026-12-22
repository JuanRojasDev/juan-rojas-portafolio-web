import React from "react";
import styled, { css, keyframes } from "styled-components";
import Shot from "./Shot";
import { flows, shotSize } from "../../data/tenderSim";

/* ─── Flujo de Make ───
   Los modulos se encienden uno tras otro mientras corre el flujo. Los colores
   son los de cada aplicacion en Make; los iconos son propios. */
const KINDS = {
  slack: ["#4a154b", "M9 3v18M15 3v18M3 9h18M3 15h18"],
  lambda: ["#c2570a", "M8 4h3l7 16M12.2 11 7 20"],
  router: ["#3f8f28", "M4 12h7M11 12l6-6M11 12l6 6M17 6h3M17 18h3"],
  iterator: ["#3f8f28", "M4 7h6v10H4zM12 12h4M19 6v.01M19 12v.01M19 18v.01"],
  clock: ["#3f8f28", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2"],
  tools: ["#7a5cd6", "M7 5h7l-7 7h7M14 14h5l-5 5h5"],
  agent: ["#6d1fd1", "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"],
  s3: ["#c93a2b", "M5 6h14l-2 13H7zM5 6c0-2 14-2 14 0"],
  http: ["#0a6fd1", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M4 12h16M12 4c5 5 5 11 0 16M12 4c-5 5-5 11 0 16"],
  calendar: ["#1a66d6", "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"],
  webhook: ["#bd3059", "M9 8a3 3 0 1 1 5 2l3 6M15 18H9M8 17a3 3 0 1 1-1-4l3-5"],
  parser: ["#c94a35", "M4 6h10M4 11h6M4 16h5M15 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6M17.5 17.5 21 21"],
};

const halo = keyframes`
  from { opacity: 0.55; transform: scale(1); }
  to { opacity: 0; transform: scale(1.45); }
`;

const Panel = styled.section`
  margin-top: 0.75rem;
  overflow: hidden;
  border: 1px solid var(--rule-solid);
  border-radius: 10px;
  background: #f5f5f5;

  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.25rem 1.25rem;
    padding: 0.35rem 0.5rem 0.35rem 1.25rem;
    border-bottom: 1px solid var(--rule);
    background: var(--paper);
  }

  h3 {
    padding: 0.5rem 0;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.3;
    outline: none;
  }

  h3 span {
    color: #6d1fd1;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.25rem;
    min-height: 60px;
    padding: 0.4rem 1.25rem 0.75rem;
  }

  footer p {
    font-size: 0.9375rem;
    line-height: 1.4;
    color: #55595c;
  }

  /* El alto ya cuenta el boton que aparece al terminar */
  @media (max-width: 640px) {
    header {
      padding-right: 1.25rem;
    }

    header button {
      padding: 0;
    }

    footer {
      align-content: flex-start;
      min-height: 124px;
    }
  }
`;

const RealButton = styled.button`
  min-height: 44px;
  padding: 0 0.75rem;
  border: 0;
  background: none;
  color: var(--accent-deep);
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
    border-radius: 6px;
  }
`;

const Modules = styled.ol`
  list-style: none;
  display: flex;
  margin: 0;
  padding: 1.25rem 0.75rem 0.5rem;

  li {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    gap: 0.55rem;
    min-width: 0;
    padding: 0 0.25rem;
    font-size: 0.875rem;
    line-height: 1.3;
    text-align: center;
  }

  /* Los puntos que unen un modulo con el siguiente */
  li + li::before {
    content: "";
    position: absolute;
    top: 25px;
    left: calc(-50% + 34px);
    width: calc(100% - 68px);
    height: 6px;
    background: radial-gradient(circle, #a3a8ac 2.4px, transparent 2.8px) center / 12px 6px
      repeat-x;
  }

  /* En celular el flujo baja en vertical para que se lean los nombres */
  @media (max-width: 760px) {
    flex-direction: column;
    gap: 0.9rem;
    padding: 1.1rem 1.25rem 0.5rem;

    li {
      flex-direction: row;
      gap: 0.9rem;
      padding: 0;
      font-size: 1rem;
      text-align: left;
    }

    li + li::before {
      top: -0.9rem;
      left: 19px;
      width: 6px;
      height: 0.9rem;
      background-size: 6px 7px;
      background-repeat: repeat-y;
    }
  }
`;

const Module = styled.span`
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: ${({ $agent }) => ($agent ? "18px" : "50%")};
  background: ${({ $color }) => $color};
  opacity: ${({ $state }) => ($state === "waiting" ? 0.3 : 1)};
  transition: opacity 200ms ease;

  svg {
    width: 26px;
    height: 26px;
    fill: none;
    stroke: #fff;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  ${({ $state }) =>
    $state === "running" &&
    css`
      &::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: inherit;
        animation: ${halo} 700ms ease-out infinite;
      }
    `}

  ${({ $state }) =>
    $state === "done" &&
    css`
      &::after {
        content: "✓" / "";
        position: absolute;
        top: -4px;
        right: -4px;
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        border: 2px solid #f5f5f5;
        border-radius: 50%;
        background: #17603a;
        color: #fff;
        font-size: 0.6875rem;
        font-weight: 700;
      }
    `}

  @media (max-width: 760px) {
    width: 44px;
    height: 44px;
    border-radius: ${({ $agent }) => ($agent ? "14px" : "50%")};
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none;
      opacity: 0;
    }
  }
`;

const MakeFlow = ({ id, done, t, labels, panelRef, children }) => {
  const { modules, shots } = flows[id];
  const copy = t.make.flows[id];
  const finished = done >= modules.length;

  return (
    <Panel ref={panelRef} aria-label={`${t.make.label}: ${copy.title}`}>
      <header>
        <h3 tabIndex={-1}>
          <span>{t.make.label}</span> · {copy.title}
        </h3>
        <div>
          {shots.map((src, i) => (
            <Shot
              key={src}
              as={RealButton}
              label={shots.length > 1 ? t.make.realN(i + 1) : t.make.real}
              shot={{ src, alt: copy.alt[i], ...shotSize(src) }}
              labels={labels}
            />
          ))}
        </div>
      </header>
      <Modules>
        {modules.map((kind, i) => {
          const [color, path] = KINDS[kind];
          const state = i < done ? "done" : i === done ? "running" : "waiting";
          return (
            // eslint-disable-next-line react/no-array-index-key
            <li key={`${id}-${i}`}>
              <Module $color={color} $agent={kind === "agent"} $state={state}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={path} />
                </svg>
              </Module>
              {copy.modules[i]}
            </li>
          );
        })}
      </Modules>
      <footer>
        <p>
          {finished ? `${t.make.done}. ${t.make.note}` : t.make.running(copy.modules[done])}
        </p>
        {children}
      </footer>
    </Panel>
  );
};

export default MakeFlow;
