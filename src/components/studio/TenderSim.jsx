import React, { useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "./SmoothScroll";
import MakeFlow from "./MakeFlow";
import CostModule from "./CostModule";
import { BUDGET, WORKERS, costTotal, flows, tenderSim } from "../../data/tenderSim";

/* ─── Ejercicio de licitacion ───
   Una ventana de Slack que responde a las reacciones y, debajo, el flujo de
   Make que activa cada una. Todo ocurre en el navegador. */
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
const TICK = 520;
// En celular se deja libre el boton del menu, que flota arriba a la derecha
const topGap = () => (window.innerWidth <= 760 ? 84 : 24);

const appear = keyframes`
  from { opacity: 0; transform: translateY(8px); }
`;

const fade = keyframes`
  from { opacity: 0; }
`;

const entrance = css`
  animation: ${appear} 240ms ${EASE} both;

  @media (prefers-reduced-motion: reduce) {
    animation: ${fade} 160ms ease both;
  }
`;

const focusRing = css`
  &:focus-visible {
    outline: 2px solid #1264a3;
    outline-offset: 2px;
  }
`;

const Guide = styled.div`
  min-height: 6.5rem;
  padding-bottom: 1rem;

  h3 {
    margin-bottom: 0.3rem;
    font-size: var(--body-lg);
    font-weight: 500;
    line-height: 1.2;
    outline: none;
  }

  p {
    font-size: 1rem;
    line-height: 1.45;
    color: var(--ink-soft);
  }

  .step {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    min-height: 44px;
    font-size: 0.875rem;
    color: var(--ink-soft);
  }

  .step button {
    min-height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
    ${focusRing}
  }

  @media (max-width: 640px) {
    min-height: 10rem;
  }
`;

/* ─── Ventana de Slack ─── */
const Window = styled.div`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: 500px;
  overflow: hidden;
  border: 1px solid #350d36;
  border-radius: 10px;
  background: #350d36;
  color: #1d1c1d;
  font-size: 0.9375rem;
  line-height: 1.47;

  @media (max-width: 760px) {
    height: 600px;
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: center;
  padding: 0.4rem 1rem;

  span {
    width: min(100%, 34rem);
    padding: 0.2rem 0.75rem;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
    font-size: 0.8125rem;
  }
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: 72px 224px minmax(0, 1fr);
  min-height: 0;

  @media (max-width: 1080px) {
    grid-template-columns: 200px minmax(0, 1fr);
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
`;

const IconRail = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  padding-top: 0.5rem;
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 700;

  > span {
    display: grid;
    justify-items: center;
    gap: 0.2rem;
  }

  b {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: #ddd;
    color: #350d36;
    font-size: 0.9375rem;
  }

  i {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
  }

  > span:nth-child(2) i {
    background: rgba(255, 255, 255, 0.22);
  }

  svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (max-width: 1080px) {
    display: none;
  }
`;

const Sidebar = styled.nav`
  padding: 0.75rem 0.5rem;
  border-radius: 8px 0 0 0;
  background: #532753;
  color: #fff;

  strong {
    display: block;
    padding: 0 0.6rem 0.9rem;
    font-size: 1.0625rem;
    line-height: 1.2;
  }

  ul {
    list-style: none;
    display: grid;
    gap: 2px;
    margin: 0;
    padding: 0;
  }

  button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    min-height: 44px;
    padding: 0 0.6rem;
    border: 0;
    border-radius: 6px;
    background: none;
    color: #efe1ef;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  button[aria-current] {
    background: #f9edff;
    color: #39063a;
  }

  button[data-unread] {
    color: #fff;
    font-weight: 700;
  }

  button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: -2px;
  }

  @media (hover: hover) and (pointer: fine) {
    button:not([aria-current]):hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }

  em {
    margin-left: auto;
    min-width: 1.4rem;
    padding: 0 0.4rem;
    border-radius: 999px;
    background: #cd2553;
    color: #fff;
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.4rem;
    text-align: center;
    ${entrance}
  }

  @media (max-width: 760px) {
    padding: 0.35rem;
    border-radius: 0;

    strong {
      display: none;
    }

    ul {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    button {
      gap: 0.35rem;
      padding: 0 0.45rem;
    }
  }

  @media (max-width: 360px) {
    button {
      font-size: 0.875rem;
    }
  }
`;

const Panes = styled.div`
  display: grid;
  grid-template-columns: ${({ $thread }) =>
    $thread ? "minmax(0, 1fr) minmax(0, 1.15fr)" : "minmax(0, 1fr)"};
  min-width: 0;
  min-height: 0;
  background: #fff;

  @media (max-width: 1080px) {
    grid-template-columns: minmax(0, 1fr);

    > [data-channel] {
      display: ${({ $thread }) => ($thread ? "none" : "grid")};
    }
  }
`;

const Pane = styled.div`
  position: relative;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  min-width: 0;
  min-height: 0;

  & + & {
    border-left: 1px solid #ddd;
  }

  > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 49px;
    padding: 0 0.5rem 0 1.1rem;
    border-bottom: 1px solid #ddd;
  }

  > header p {
    font-size: 1.0625rem;
    font-weight: 700;
  }

  > header button {
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 1.25rem;
    cursor: pointer;
    ${focusRing}
  }
`;

const Scroller = styled.div`
  position: relative;
  overflow-y: auto;
  padding: 0.6rem 1.1rem 0;

  &:focus-visible {
    outline: 2px solid #1264a3;
    outline-offset: -3px;
  }
`;

const Day = styled.p`
  position: relative;
  margin-bottom: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-align: center;

  &::before {
    content: "";
    position: absolute;
    inset: 50% 0 auto;
    border-top: 1px solid #ddd;
  }

  span {
    position: relative;
    display: inline-block;
    padding: 0.1rem 0.9rem;
    border: 1px solid #ddd;
    border-radius: 999px;
    background: #fff;
  }
`;

const Composer = styled.p`
  margin: 0.4rem 1.1rem 0.75rem;
  padding: 0.6rem 0.8rem;
  overflow: hidden;
  border: 1px solid #b5b5b6;
  border-radius: 8px;
  color: #616061;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Empty = styled.p`
  padding: 2.5rem 1rem;
  color: #616061;
  text-align: center;
`;

/* ─── Mensajes ─── */
const Post = styled.article`
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 0 0.6rem;
  padding-bottom: 1rem;
  ${entrance}

  .avatar {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: #e4f3e6;
    font-size: 1.2rem;
  }

  .who {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 0.4rem;
    line-height: 1.3;
  }

  .who small {
    padding: 0 0.25rem;
    border-radius: 3px;
    background: #ebebeb;
    color: #55545a;
    font-size: 0.6875rem;
    font-weight: 700;
  }

  .who time {
    color: #616061;
    font-size: 0.8125rem;
  }

  .trees {
    overflow: hidden;
    height: 1.5em;
    letter-spacing: 0.1em;
    white-space: nowrap;
  }

  .link {
    color: #1264a3;
  }

  .stars {
    overflow: hidden;
    color: #616061;
    white-space: nowrap;
  }

  h4 {
    margin: 0.8rem 0 0.15rem;
    font-size: inherit;
    font-weight: 700;
  }

  ul {
    margin: 0;
    padding-left: 1.1rem;
  }
`;

const Reactions = styled.div`
  /* Mientras falte reaccionar, la accion se mantiene a la vista */
  position: ${({ $pending }) => ($pending ? "sticky" : "static")};
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.1rem;
  padding: 0.35rem 0;
  background: #fff;

  > span,
  > button {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border-radius: 999px;
    font: inherit;
    font-size: 0.875rem;
  }

  > span {
    min-height: 28px;
    padding: 0 0.6rem;
    border: 1px solid #1264a3;
    background: #e3f0f9;
    color: #0b4c8c;
    font-weight: 700;
  }

  > button {
    min-height: 44px;
    padding: 0 0.95rem;
    border: 1px solid #a9a9ab;
    background: #f6f6f6;
    color: #1d1c1d;
    font-weight: 700;
    cursor: pointer;
    transition: transform 140ms ${EASE}, background-color 140ms ease;
    ${focusRing}
  }

  > button:active {
    transform: scale(0.97);
  }

  @media (hover: hover) and (pointer: fine) {
    > button:hover {
      background: #e8f2fa;
    }
  }
`;

const ReplyBar = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0 0.6rem;
  margin-left: -0.6rem;
  border: 1px solid transparent;
  border-radius: 6px;
  background: none;
  color: #1264a3;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  ${focusRing}

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: #ddd;
    }
  }
`;

/* ─── Analisis del agente ─── */
const Contract = styled.details`
  border-bottom: 1px solid #e3e3e3;

  summary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0.35rem 0;
    font-weight: 700;
    line-height: 1.3;
    cursor: pointer;
    list-style: none;
    ${focusRing}
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: "+" / "";
    margin-left: auto;
    padding-left: 0.5rem;
    color: #616061;
    font-size: 1.1rem;
    font-weight: 400;
  }

  &[open] summary::after {
    content: "−" / "";
  }

  ul {
    padding-bottom: 0.75rem;
  }
`;

const wide = css`
  @media (max-width: 760px) {
    width: calc(100% + 36px + 0.6rem);
    margin-left: calc(-36px - 0.6rem);
  }
`;

const Segments = styled.div`
  display: flex;
  margin: 0.4rem 0 0.25rem;
  border: 1px solid #b5b5b6;
  border-radius: 8px;
  overflow: hidden;

  button {
    flex: 1 1 auto;
    min-height: 44px;
    padding: 0.2rem 0.3rem;
    border: 0;
    background: #fff;
    color: #1d1c1d;
    font: inherit;
    font-size: 0.875rem;
    line-height: 1.2;
    cursor: pointer;
    transition: background-color 140ms ease;
  }

  button + button {
    border-left: 1px solid #b5b5b6;
  }

  button[aria-pressed="true"] {
    background: #4a154b;
    color: #fff;
    font-weight: 700;
  }

  button:focus-visible {
    outline: 2px solid #1264a3;
    outline-offset: -4px;
  }

  button[aria-pressed="true"]:focus-visible {
    outline-color: #fff;
  }

  @media (max-width: 360px) {
    button {
      font-size: 0.8125rem;
    }
  }

  ${wide}
`;

const Ratios = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 0.35rem 0.4rem 0.35rem 0;
    border-bottom: 1px solid #e3e3e3;
    font-weight: 400;
    text-align: left;
  }

  thead th {
    color: #616061;
  }

  td:last-child {
    font-weight: 700;
    white-space: nowrap;
  }

  @media (max-width: 360px) {
    font-size: 0.8125rem;
  }

  ${wide}
`;

const Hidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

const FileCard = styled.div`
  display: flex;
  gap: 0.7rem;
  margin-top: 0.8rem;
  padding: 0.7rem;
  border: 1px solid #ddd;
  border-radius: 8px;

  > div {
    min-width: 0;
  }

  strong {
    display: block;
    overflow-wrap: anywhere;
    line-height: 1.3;
  }

  p {
    color: #616061;
    font-size: 0.875rem;
    line-height: 1.4;
  }
`;

const NextButton = styled.button`
  min-height: 44px;
  padding: 0.4rem 1.25rem;
  border: 0;
  border-radius: 999px;
  background: var(--accent-deep);
  color: #fff;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: transform 140ms ${EASE};
  ${entrance}

  &:active {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  @media (max-width: 640px) {
    width: 100%;
  }
`;

const Note = styled.p`
  max-width: 78ch;
  margin-top: 1rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-soft);
`;

const RAIL_ICONS = [
  "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  "M4 5h16v11H9l-5 4z",
  "M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4",
  "M6 3h8l4 4v14H6zM14 3v4h4",
];

const Lock = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3.5 7h9v6.5h-9zM5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
  </svg>
);

const BotPost = ({ t, time, children }) => (
  <Post>
    <span className="avatar" aria-hidden="true">
      🌿
    </span>
    <div>
      <p className="who">
        <b>{t.bot}</b>
        <small>{t.app}</small>
        <time>{time}</time>
      </p>
      {children}
    </div>
  </Post>
);

const ReactionRow = ({ t, given, choices }) =>
  given.length + choices.length > 0 && (
    <Reactions $pending={choices.length > 0} role="group" aria-label={t.reactions}>
      {given.map((emoji) => (
        <span key={emoji}>{emoji} 1</span>
      ))}
      {choices.map(({ emoji, label, act }) => (
        <button key={emoji} type="button" data-react onClick={act}>
          <span aria-hidden="true">{emoji}</span> {label}
        </button>
      ))}
    </Reactions>
  );

const Opportunity = ({ t, folder, given, choices }) => (
  <BotPost t={t} time="8:02">
    <p className="trees" aria-hidden="true">
      {"🌳".repeat(20)}
    </p>
    {t.message.map(([label, value]) => (
      <p key={label}>
        {label}: {value}
      </p>
    ))}
    {folder && (
      <p>
        {t.folder[0]}: <span className="link">{t.folder[1]}</span>
      </p>
    )}
    <ReactionRow t={t} given={given} choices={choices} />
  </BotPost>
);

const Study = ({ t, children }) => (
  <BotPost t={t} time="14:01">
    <p>
      {t.message[3][0]}: {t.study.object}
    </p>
    <p className="stars" aria-hidden="true">
      {"*".repeat(44)}
    </p>
    {t.study.sections.map(([title, items]) => (
      <React.Fragment key={title}>
        <h4>{title.toUpperCase()}</h4>
        <ul>
          {items.map(([label, text]) => (
            <li key={label}>
              <b>{label}:</b> {text}
            </li>
          ))}
        </ul>
      </React.Fragment>
    ))}
    {children}
  </BotPost>
);

const Match = ({ t }) => {
  const m = t.match;
  const [who, setWho] = useState(0);
  const [icon, verdict] = m.verdicts[who];

  return (
    <BotPost t={t} time="14:16">
      <h4 style={{ marginTop: "0.2rem" }}>📋 {m.title}</h4>
      <h4>{m.experience}</h4>
      <ul>
        {m.experienceText.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <h4>{m.contracts}</h4>
      {m.list.map(({ icon: mark, name, data }, i) => (
        <Contract key={name} open={i === 0}>
          <summary>
            <span aria-hidden="true">{mark}</span> {name}
          </summary>
          <ul>
            {data.map((value, k) => (
              <li key={m.details[k]}>
                <b>{m.details[k]}:</b> {value}
              </li>
            ))}
          </ul>
        </Contract>
      ))}
      <h4>{m.finance}</h4>
      <Segments role="group" aria-label={m.finance}>
        {m.options.map((option, i) => (
          <button
            key={option}
            type="button"
            aria-pressed={who === i}
            onClick={() => setWho(i)}
          >
            {option}
          </button>
        ))}
      </Segments>
      <Ratios>
        <thead>
          <tr>
            {m.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {m.rows.map(([name, needs, ...values]) => {
            const [value, ok] = values[who];
            return (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{needs}</td>
                <td>
                  <span aria-hidden="true">{ok ? "✅" : "❌"}</span> {value}
                  <Hidden>, {ok ? m.yes : m.no}</Hidden>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Ratios>
      <p role="status" style={{ marginTop: "0.5rem" }}>
        <span aria-hidden="true">{icon}</span> <b>{verdict}</b>
      </p>
      <h4>{m.strategy}</h4>
      <p>{m.strategyText}</p>
      <h4>{m.verdict}</h4>
      <p>{m.verdictText}</p>
      <FileCard>
        <span aria-hidden="true">📄</span>
        <div>
          <strong>{m.file[0]}</strong>
          <p>{m.file[1]}</p>
        </div>
      </FileCard>
    </BotPost>
  );
};

const People = ({ t }) => (
  <BotPost t={t} time="14:24">
    <h4 style={{ marginTop: "0.2rem" }}>👥 {t.people.title}</h4>
    {t.people.roles.map(([role, names]) => (
      <React.Fragment key={role}>
        <h4>{role}</h4>
        <ul>
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </React.Fragment>
    ))}
    <p style={{ marginTop: "0.6rem" }}>{t.people.note}</p>
  </BotPost>
);

const FRESH = {
  view: "opportunities",
  thread: false,
  decision: null,
  flow: "publish",
  done: flows.publish.modules.length,
  // Flujos que ya terminaron
  ran: {},
  seen: { opportunities: true },
  workers: WORKERS.start,
};

/* En que paso de los seis va cada momento */
const STEP = {
  decide: 1, opening: 1, discarded: 1, opened: 1,
  documents: 2, ready: 2,
  reading: 3, studied: 3, study: 3,
  crossing: 4, matched: 4, match: 4, searching: 4,
  people: 5, cost: 5, estimating: 5, over: 5, fits: 5,
  approve: 6, creating: 6, done: 6,
};

const RUNNING = {
  open: "opening", discard: "opening", documents: "documents", study: "reading",
  match: "crossing", people: "searching", cost: "estimating", project: "creating",
};

const TenderSim = ({ language, labels }) => {
  const t = tenderSim[language];
  const [state, setState] = useState(FRESH);
  const frameRef = useRef(null);
  const titleRef = useRef(null);
  const makeRef = useRef(null);
  const channelRef = useRef(null);
  const threadRef = useRef(null);
  const peopleRef = useRef(null);
  const moved = useRef(false);

  const { view, thread, decision, flow, done, ran, seen, workers } = state;
  const running = done < flows[flow].modules.length;
  const past = (id, n) => ran[id] || (flow === id && done >= n);
  const fits = Boolean(ran.cost) && costTotal(workers) <= BUDGET;

  // Donde esta cada mensaje segun lo que ya hizo el flujo
  const has = {
    opportunities: !past("open", 5) && !past("discard", 4),
    shortlist: past("open", 5),
    study: past("study", 5),
    discarded: past("discard", 3),
  };

  const stage = (() => {
    if (running) return RUNNING[flow];
    if (!decision) return "decide";
    if (decision === "no") return "discarded";
    if (ran.project) return "done";
    if (!ran.documents) return "opened";
    if (!ran.study) return "ready";
    if (!ran.match) return view === "study" ? "study" : "studied";
    if (!ran.people) return thread && view === "study" ? "match" : "matched";
    if (!ran.cost) return view === "cost" ? "cost" : "people";
    if (!fits) return "over";
    return view === "study" ? "approve" : "fits";
  })();

  // Cada flujo avanza un modulo por vez
  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(
      () =>
        setState((prev) => {
          const next = prev.done + 1;
          const ended = next >= flows[prev.flow].modules.length;
          return {
            ...prev,
            done: next,
            ran: ended ? { ...prev.ran, [prev.flow]: true } : prev.ran,
          };
        }),
      TICK
    );
    return () => clearTimeout(timer);
  }, [running, flow, done]);

  // La ventana cambia de alto: los revelados de mas abajo se recalculan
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

  // Con scrollY y no con el elemento: Lenis calcula desde su propia posicion,
  // que queda atrasada cuando el tabulador mueve la pagina
  const scrollPage = (y) => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 0.7 });
    else window.scrollTo(0, y);
  };

  // Al cambiar de canal: foco en la guia y, si quedo fuera de vista, subir
  useEffect(() => {
    channelRef.current?.scrollTo(0, 0);
    threadRef.current?.scrollTo(0, 0);
    if (!moved.current) return;
    titleRef.current.focus({ preventScroll: true });
    const { top } = frameRef.current.getBoundingClientRect();
    if (top > 8 && top < window.innerHeight * 0.2) return;
    scrollPage(window.scrollY + top - topGap());
  }, [view, thread, decision]);

  // Al activar un flujo, que se vea; el foco pasa a el si se perdio
  useEffect(() => {
    if (!running) return;
    const rect = makeRef.current.getBoundingClientRect();
    const extra = Math.min(rect.bottom + 16 - window.innerHeight, rect.top - topGap());
    if (extra > 0) scrollPage(window.scrollY + extra);
    if (document.activeElement === document.body)
      makeRef.current.querySelector("h3").focus({ preventScroll: true });
  }, [running, flow]);

  // La segunda respuesta del hilo se muestra al llegar
  useEffect(() => {
    if (ran.people && peopleRef.current)
      threadRef.current.scrollTop = peopleRef.current.offsetTop - 12;
  }, [ran.people]);

  const run = (id, extra) => setState((prev) => ({ ...prev, ...extra, flow: id, done: 0 }));

  const goTo = (next, openThread = false) => {
    moved.current = true;
    setState((prev) => {
      const start =
        next === "shortlist" && prev.ran.open && !prev.ran.documents && !running
          ? { flow: "documents", done: 0 }
          : {};
      return {
        ...prev,
        ...start,
        view: next,
        thread: openThread,
        seen: { ...prev.seen, [next]: true },
      };
    });
  };

  const restart = () => {
    moved.current = true;
    setState(FRESH);
  };

  const NEXT = {
    decide: view !== "opportunities" && [t.go.opportunities, () => goTo("opportunities")],
    discarded: [t.go.retry, restart],
    opened: [t.go.shortlist, () => goTo("shortlist")],
    ready: [t.go.advance, () => run("study")],
    studied: [t.go.study, () => goTo("study")],
    matched: [t.go.thread, () => goTo("study", true)],
    people: [t.go.cost, () => goTo("cost")],
    over: view !== "cost" && [t.go.cost, () => goTo("cost")],
    fits: [t.go.approve, () => goTo("study")],
    done: [t.restart, restart],
  };
  const next = NEXT[stage];
  const nextButton = next && (
    <NextButton type="button" data-primary onClick={next[1]}>
      {next[0]}
    </NextButton>
  );

  const studyGiven = [
    (ran.match || flow === "match") && "👍",
    (ran.people || flow === "people") && "📄",
    (ran.project || flow === "project") && "✅",
  ].filter(Boolean);
  const studyChoices = {
    study: [{ emoji: "👍", label: t.actions.match, act: () => run("match") }],
    match: [{ emoji: "📄", label: t.actions.people, act: () => run("people") }],
    approve: [{ emoji: "✅", label: t.actions.ok, act: () => run("project") }],
  }[stage] || [];

  const replies = Number(past("match", 6)) + Number(past("people", 6));
  const [title, text] = t.guide[stage];
  const unread = (id) => has[id] && !seen[id];

  const channel = {
    opportunities: (
      <Opportunity
        t={t}
        given={decision ? [decision === "yes" ? "👍" : "❌"] : []}
        choices={
          decision
            ? []
            : [
                { emoji: "👍", label: t.actions.up, act: () => run("open", { decision: "yes" }) },
                { emoji: "❌", label: t.actions.no, act: () => run("discard", { decision: "no" }) },
              ]
        }
      />
    ),
    shortlist: (
      <Opportunity t={t} folder given={past("documents", 4) ? ["📄"] : []} choices={[]} />
    ),
    discarded: <Opportunity t={t} given={["❌"]} choices={[]} />,
    study: (
      <Study t={t}>
        <ReactionRow t={t} given={studyGiven} choices={thread ? [] : studyChoices} />
        {replies > 0 && (
          <ReplyBar type="button" onClick={() => goTo("study", true)}>
            <span aria-hidden="true">🌿</span> {t.replies(replies)}
          </ReplyBar>
        )}
      </Study>
    ),
  };

  return (
    <div ref={frameRef} data-sim data-stage={stage}>
      <Guide>
        <div className="step">
          <span>{t.progress(STEP[stage], 6)}</span>
          {decision && stage !== "done" && stage !== "discarded" && (
            <button type="button" onClick={restart}>
              {t.restart}
            </button>
          )}
        </div>
        <div aria-live="polite">
          <h3 ref={titleRef} tabIndex={-1}>
            {title}
          </h3>
          <p>{text}</p>
        </div>
      </Guide>

      {view === "cost" ? (
        <CostModule
          t={t}
          status={ran.cost ? "read" : flow === "cost" ? (done >= 3 ? "read" : "reading") : "waiting"}
          ready={Boolean(ran.cost)}
          workers={workers}
          onWorkers={(value) => setState((prev) => ({ ...prev, workers: value }))}
          onRead={() => run("cost")}
          onBack={() => goTo("study")}
        >
          {nextButton}
        </CostModule>
      ) : (
        <Window>
          <TopBar aria-hidden="true">
            <span>{t.search}</span>
          </TopBar>
          <Body>
            <IconRail aria-hidden="true">
              <b>LI</b>
              {t.rail.map((name, i) => (
                <span key={name}>
                  <i>
                    <svg viewBox="0 0 24 24">
                      <path d={RAIL_ICONS[i]} />
                    </svg>
                  </i>
                  {name}
                </span>
              ))}
            </IconRail>
            <Sidebar aria-label={t.channelsLabel}>
              <strong>{t.workspace}</strong>
              <ul>
                {Object.entries(t.channels).map(([id, name]) => (
                  <li key={id}>
                    <button
                      type="button"
                      aria-current={view === id ? "true" : undefined}
                      data-unread={unread(id) || undefined}
                      onClick={() => goTo(id)}
                    >
                      <span aria-hidden="true">{id === "opportunities" ? <Lock /> : "#"}</span>
                      {name}
                      {unread(id) && (
                        <em>
                          1<Hidden> {t.unread}</Hidden>
                        </em>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </Sidebar>
            <Panes $thread={thread}>
              <Pane data-channel>
                <header>
                  <p>
                    <span aria-hidden="true"># </span>
                    {t.channels[view]}
                  </p>
                </header>
                {/* tabIndex: con teclado tambien se puede desplazar */}
                <Scroller
                  ref={channelRef}
                  tabIndex={0}
                  role="region"
                  aria-label={`#${t.channels[view]}`}
                  data-lenis-prevent
                >
                  {has[view] ? (
                    <>
                      <Day>
                        <span>{t.today}</span>
                      </Day>
                      {channel[view]}
                    </>
                  ) : (
                    <Empty>{view === "opportunities" ? t.moved : t.empty}</Empty>
                  )}
                </Scroller>
                <Composer aria-hidden="true">{t.composer(t.channels[view])}</Composer>
              </Pane>
              {thread && (
                <Pane>
                  <header>
                    <p>{t.thread}</p>
                    <button type="button" aria-label={t.closeThread} onClick={() => goTo("study")}>
                      ×
                    </button>
                  </header>
                  <Scroller
                    ref={threadRef}
                    tabIndex={0}
                    role="region"
                    aria-label={t.thread}
                    data-lenis-prevent
                  >
                    <Match t={t} />
                    {past("people", 6) && (
                      <div ref={peopleRef}>
                        <People t={t} />
                      </div>
                    )}
                    <ReactionRow t={t} given={studyGiven} choices={studyChoices} />
                  </Scroller>
                </Pane>
              )}
            </Panes>
          </Body>
        </Window>
      )}

      <MakeFlow id={flow} done={done} t={t} labels={labels} panelRef={makeRef}>
        {view !== "cost" && nextButton}
      </MakeFlow>
      <Note>{t.note}</Note>
    </div>
  );
};

export default TenderSim;
