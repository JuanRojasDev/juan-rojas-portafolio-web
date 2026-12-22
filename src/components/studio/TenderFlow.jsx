import React, { useId, useRef, useState } from "react";
import styled from "styled-components";
import { RevealBlock } from "./Reveal";
import { getLenis } from "./SmoothScroll";

/* ─── Como funciona un flujo de agentes ───
   Cifras, el proceso paso a paso con su evidencia y, si hay capturas, el
   calculo del costo antes y despues de cambiar un dato. */
const Wrap = styled.section`
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 var(--gutter) var(--section);
`;

const Figures = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.25rem, 4vw, 4rem);
  margin: 0;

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

  /* En celular, 59.713 no cabe en un tercio: cada cifra pasa a su fila */
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 0;
    border-bottom: 1px solid var(--rule);

    > div {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 1rem;
      padding: 1.1rem 0;
      border-top: 1px solid var(--rule);
    }

    dt {
      order: 2;
      margin: 0;
    }
  }
`;

const FiguresNote = styled.p`
  max-width: 72ch;
  margin: 1.75rem 0 clamp(4rem, 9vw, 8rem);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-soft);
`;

const Heading = styled.h2`
  max-width: 18ch;
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
  font-size: var(--display-2);
  font-weight: 500;
  line-height: 1.05;
`;

const Steps = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--rule);

  > li {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: 0.6rem clamp(2rem, 6vw, 6rem);
    padding: clamp(1.6rem, 2.8vw, 2.6rem) 0;
    border-top: 1px solid var(--rule);
  }

  h3 {
    font-size: var(--body-lg);
    font-weight: 500;
    line-height: 1.25;
  }

  @media (max-width: 860px) {
    > li {
      grid-template-columns: 1fr;
    }
  }
`;

const Text = styled.p`
  max-width: 58ch;
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  line-height: 1.5;
  color: var(--ink-soft);
`;

const Figure = styled.figure`
  min-width: 0;
  margin: ${({ $flush }) => ($flush ? "0" : "clamp(1.4rem, 2.4vw, 2rem) 0 0")};
`;

const Caption = styled.figcaption`
  max-width: 72ch;
  margin-top: 0.8rem;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--ink-soft);
`;

/* Mensaje de Slack rehecho en codigo: el pie dice que es una recreacion */
const Message = styled.div`
  padding: clamp(1.25rem, 2.4vw, 2rem);
  border: 1px solid var(--rule);
  border-radius: 10px;

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.45rem 1.25rem;
    margin: 0;
    font-size: 1rem;
    line-height: 1.45;
  }

  dt {
    color: var(--ink-soft);
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }

  ul {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1.4rem 0 0;
    padding: 0;
  }

  li {
    padding: 0.4rem 0.85rem;
    border: 1px solid var(--rule-solid);
    border-radius: 999px;
    font-size: 0.9375rem;
    line-height: 1.4;
  }
`;

const Quote = styled.blockquote`
  margin: 0;
  padding: clamp(1.25rem, 2.4vw, 2rem);
  border-radius: 10px;
  background: var(--ink);
  color: var(--paper-on-ink);
  font-size: clamp(1.05rem, 1.4vw, 1.25rem);
  line-height: 1.55;
`;

/* ─── Capturas: se abren grandes, porque los flujos tienen letra pequena ─── */
const ShotButton = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 10px;
  background: #f5f5f5;
  cursor: zoom-in;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Dialog = styled.dialog`
  width: min(96vw, 1848px);
  max-width: none;
  max-height: 92vh;
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 10px;
  background: var(--paper);
  color: var(--ink);

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &::backdrop {
    background: rgba(20, 21, 23, 0.72);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.6rem 0.6rem 0.6rem 1.25rem;
    border-bottom: 1px solid var(--rule);
    font-size: 0.9375rem;
    line-height: 1.35;
  }

  header button {
    flex: none;
    min-height: 44px;
    padding: 0 1.1rem;
    border: 1px solid var(--rule-solid);
    border-radius: 999px;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .shot {
    overflow: auto;
    overscroll-behavior: contain;
  }

  /* En celular la imagen conserva un tamano legible y se desplaza */
  img {
    display: block;
    width: 100%;
    min-width: 1100px;
    height: auto;
  }
`;

const Shot = ({ shot, labels }) => {
  const dialogRef = useRef(null);

  const open = () => {
    dialogRef.current.showModal();
    getLenis()?.stop();
  };

  return (
    <>
      <ShotButton
        type="button"
        onClick={open}
        aria-label={`${labels.zoom}: ${shot.alt}`}
      >
        <img src={shot.src} alt="" width={shot.w} height={shot.h} loading="lazy" />
      </ShotButton>
      <Dialog
        ref={dialogRef}
        aria-label={shot.alt}
        onClose={() => getLenis()?.start()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <header>
          <span>{shot.alt}</span>
          <button type="button" onClick={() => dialogRef.current.close()}>
            {labels.close}
          </button>
        </header>
        <div className="shot" data-lenis-prevent>
          <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
        </div>
      </Dialog>
    </>
  );
};

/* ─── Recalculo: la misma pantalla antes y despues de cambiar un dato ─── */
const Cost = styled.div`
  margin-top: clamp(4rem, 9vw, 8rem);
`;

const Switch = styled.fieldset`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin: clamp(1.6rem, 3vw, 2.4rem) 0 1.1rem;
  padding: 0;
  border: 0;

  legend {
    float: left;
    margin-right: 0.6rem;
    font-size: 1rem;
  }

  @media (max-width: 560px) {
    legend {
      width: 100%;
    }
  }

  label {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: 46px;
    padding: 0 20px;
    border: 1px solid var(--rule-solid);
    border-radius: 23px;
    font-size: 0.9375rem;
    font-weight: 450;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  label:has(input:checked) {
    border-color: var(--ink);
    background: var(--ink);
    color: var(--paper-on-ink);
  }

  label:has(input:focus-visible) {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

const Total = styled.p`
  margin-top: 1.1rem;
  font-size: var(--body-lg);
  line-height: 1.35;
`;

const Pair = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: clamp(2rem, 4vw, 4rem);
  margin-top: clamp(2.5rem, 5vw, 4.5rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const CostSection = ({ cost, labels }) => {
  const [active, setActive] = useState(0);
  const name = useId();
  const current = cost.options[active];

  return (
    <Cost>
      <RevealBlock y={24}>
        <Heading>{cost.title}</Heading>
        <Text>{cost.text}</Text>
      </RevealBlock>

      <Switch>
        <legend>{cost.legend}</legend>
        {cost.options.map(({ label }, i) => (
          <label key={label}>
            <input
              type="radio"
              name={name}
              checked={i === active}
              onChange={() => setActive(i)}
            />
            {label}
          </label>
        ))}
      </Switch>
      <Figure $flush>
        <Shot shot={current.shot} labels={labels} />
        <Total aria-live="polite">{current.result}</Total>
        <Caption>{cost.caption}</Caption>
      </Figure>

      <Pair>
        {cost.details.map(({ shot, caption }) => (
          <Figure key={caption} $flush>
            <Shot shot={shot} labels={labels} />
            <Caption>{caption}</Caption>
          </Figure>
        ))}
      </Pair>
    </Cost>
  );
};

const TenderFlow = ({ data, language }) => {
  const { figures, figuresNote, title, steps, cost, labels } = data[language];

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
        <FiguresNote>{figuresNote}</FiguresNote>
      </RevealBlock>

      <RevealBlock y={24}>
        <Heading>{title}</Heading>
      </RevealBlock>
      <Steps>
        {steps.map(({ name, text, message, quote, shot, caption }) => (
          <li key={name}>
            <h3>{name}</h3>
            <div>
              <Text>{text}</Text>
              {message && (
                <Figure>
                  <Message>
                    <dl>
                      {message.fields.map(([label, value]) => (
                        <React.Fragment key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </React.Fragment>
                      ))}
                    </dl>
                    <ul>
                      {message.reactions.map((reaction) => (
                        <li key={reaction}>{reaction}</li>
                      ))}
                    </ul>
                  </Message>
                  <Caption>{message.note}</Caption>
                </Figure>
              )}
              {quote && (
                <Figure>
                  <Quote>{quote.text}</Quote>
                  <Caption>{quote.note}</Caption>
                </Figure>
              )}
              {shot && (
                <Figure>
                  <Shot shot={shot} labels={labels} />
                  <Caption>{caption}</Caption>
                </Figure>
              )}
            </div>
          </li>
        ))}
      </Steps>

      {cost && <CostSection cost={cost} labels={labels} />}
    </Wrap>
  );
};

export default TenderFlow;
