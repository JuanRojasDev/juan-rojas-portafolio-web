import React from "react";
import styled from "styled-components";
import { RevealBlock } from "./Reveal";

/* ─── Como funciona un flujo de agentes ───
   Cifras, pasos y un ejemplo de lo que entrega un agente lector. */
const Wrap = styled.section`
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 var(--gutter) var(--section);
`;

const Figures = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.25rem, 4vw, 4rem);
  margin: 0 0 clamp(4rem, 9vw, 8rem);

  > div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
  }

  dt {
    margin-top: 0.7rem;
    font-size: 1rem;
    line-height: 1.35;
    color: var(--ink-soft);
  }

  dd {
    margin: 0;
    font-size: clamp(2.6rem, 7vw, 6.3rem);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  @media (max-width: 640px) {
    dt {
      font-size: 0.875rem;
    }
  }
`;

const Heading = styled.h2`
  max-width: 16ch;
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
  font-size: var(--display-2);
  font-weight: 500;
  line-height: 1.05;
`;

const Steps = styled.ol`
  list-style: none;
  margin: 0 0 clamp(4rem, 9vw, 8rem);
  padding: 0;
  border-bottom: 1px solid var(--rule);

  li {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: 0.6rem clamp(2rem, 6vw, 6rem);
    padding: clamp(1.4rem, 2.4vw, 2.1rem) 0;
    border-top: 1px solid var(--rule);
  }

  h3 {
    font-size: var(--body-lg);
    font-weight: 500;
    line-height: 1.25;
  }

  p {
    max-width: 58ch;
    font-size: clamp(1rem, 1.3vw, 1.2rem);
    line-height: 1.5;
    color: var(--ink-soft);
  }

  @media (max-width: 860px) {
    li {
      grid-template-columns: 1fr;
    }
  }
`;

const Example = styled.figure`
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--rule);
  border-radius: 10px;
  overflow: hidden;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Pane = styled.div`
  min-width: 0;
  padding: clamp(1.5rem, 3.2vw, 3rem);
  background: ${({ $dark }) => ($dark ? "var(--ink)" : "var(--paper)")};
  color: ${({ $dark }) => ($dark ? "var(--paper-on-ink)" : "var(--ink)")};

  h3 {
    margin-bottom: 1.4rem;
    font-size: 1rem;
    font-weight: 500;
  }

  blockquote {
    margin: 0;
    font-size: clamp(1.1rem, 1.6vw, 1.4rem);
    line-height: 1.6;
  }

  mark {
    padding: 0.08em 0.15em;
    background: ${({ $accent }) => `${$accent}2e`};
    color: inherit;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }

  pre {
    margin: 0;
    font-family: ui-monospace, "Cascadia Code", Consolas, Menlo, monospace;
    font-size: clamp(0.82rem, 1.1vw, 0.98rem);
    line-height: 1.75;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
`;

const Note = styled.figcaption`
  grid-column: 1 / -1;
  padding: 0.9rem clamp(1.5rem, 3.2vw, 3rem);
  border-top: 1px solid var(--rule);
  font-size: 0.875rem;
  color: var(--ink-soft);
`;

const TenderFlow = ({ data, accent, language }) => {
  const { figures, title, steps, example } = data[language];

  return (
    <Wrap>
      <RevealBlock y={24}>
        <Figures>
          {figures.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </Figures>
      </RevealBlock>

      <RevealBlock y={24}>
        <Heading>{title}</Heading>
      </RevealBlock>
      <Steps>
        {steps.map(({ name, text }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </Steps>

      <RevealBlock y={24}>
        <Example>
          <Pane $accent={accent}>
            <h3>{example.sourceTitle}</h3>
            <blockquote>
              {example.before} <mark>{example.quote}</mark> {example.after}
            </blockquote>
          </Pane>
          <Pane $dark>
            <h3>{example.outputTitle}</h3>
            <pre>{example.output}</pre>
          </Pane>
          <Note>{example.note}</Note>
        </Example>
      </RevealBlock>
    </Wrap>
  );
};

export default TenderFlow;
