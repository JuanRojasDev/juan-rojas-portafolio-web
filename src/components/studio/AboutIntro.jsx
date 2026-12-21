import React, { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─── Bloque de presentación del "Acerca": retrato a color + datos + cifras ───
const Grid = styled.section`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: stretch;
  margin-bottom: var(--section);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

/* 6:5 es la altura minima: si los datos ocupan mas (tablet, ingles), la
   tarjeta se estira con ellos y los bordes de ambas columnas coinciden. */
const Card = styled.div`
  position: relative;
  align-self: stretch;
  justify-self: stretch;
  aspect-ratio: 6 / 5;
  overflow: hidden;
  border-radius: 6px;
  background: radial-gradient(120% 90% at 50% 20%, #9a9da1 0%, #8e9194 55%, #83878b 100%);
`;

/* Retrato vertical (1100x1430) con la nariz al 64% de su ancho: ese punto va al
   centro de la tarjeta con cualquier proporcion. El tope del 86% evita que se
   recorte de mas el hombro izquierdo cuando la tarjeta es alta y angosta. */
const Portrait = styled.div`
  position: absolute;
  left: 50%;
  bottom: -9%;
  height: 100%;
  aspect-ratio: 1100 / 1430;
  max-width: 86%;
  transform: translateX(-64%);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: 50% 100%;
    will-change: transform;
  }
`;

/* Columna de datos: ocupa el alto de la foto. El boton queda arriba, alineado
   con el borde superior de la foto, y los datos y cifras abajo, alineados con
   su borde inferior. */
const Side = styled.div`
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
`;

/* En celular el boton va de lado a lado, como la foto y las lineas. Entre 861 y
   1100px todo es mas compacto para que la foto no tenga que estirarse tanto. */
const Action = styled.div`
  @media (min-width: 861px) and (max-width: 1100px) {
    > * {
      height: 54px;
      padding-inline: 22px;
    }
  }

  @media (max-width: 560px) {
    > * {
      width: 100%;
      padding-inline: 12px;
    }
  }
`;

const Facts = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: clamp(1.25rem, 3vw, 2.5rem);

  dt,
  dd {
    margin: 0;
    padding: 0.9rem 0;
    border-top: 1px solid var(--rule);

    @media (min-width: 861px) and (max-width: 1100px) {
      padding-block: 0.7rem;
    }
  }

  dt {
    font-size: var(--label);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--ink-faint);
    padding-top: 1.05rem;

    @media (min-width: 861px) and (max-width: 1100px) {
      padding-top: 0.85rem;
    }
  }

  dd {
    font-size: 1.05rem;
  }
`;

const Stats = styled.ul`
  list-style: none;
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;

  li {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  strong {
    font-size: clamp(2.4rem, 4.6vw, 3.8rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  span {
    font-size: 0.85rem;
    line-height: 1.35;
    color: var(--ink-faint);
    max-width: 18ch;
  }
`;

/** Cifra que cuenta desde 0 la primera vez que entra en pantalla. */
const CountUp = ({ value, suffix = "" }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return undefined;
    const state = { n: 0 };
    el.textContent = `0${suffix}`;
    const tween = gsap.to(state, {
      n: value,
      duration: 1.4,
      ease: "expo.out",
      paused: true,
      onUpdate: () => {
        el.textContent = `${Math.round(state.n)}${suffix}`;
      },
    });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      once: true,
      onEnter: () => tween.play(),
    });
    return () => {
      st.kill();
      tween.kill();
      el.textContent = `${value}${suffix}`;
    };
  }, [value, suffix]);

  return (
    <strong ref={ref} aria-label={`${value}${suffix}`}>
      {value}
      {suffix}
    </strong>
  );
};

const AboutIntro = ({ photo, facts, stats, action }) => {
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card || reduced()) return undefined;
    const img = card.querySelector("img");
    // Parallax suave: la foto sube un poco más lento que el scroll
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: 4 },
        {
          yPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, card);
    return () => ctx.revert();
  }, []);

  return (
    <Grid>
      <Card ref={cardRef}>
        <Portrait>
          <img src={photo} alt="Juan Andrés Rojas" />
        </Portrait>
      </Card>
      <Side>
        {action ? <Action>{action}</Action> : null}
        <div>
          <Facts>
            {facts.map((f) => (
              <React.Fragment key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </React.Fragment>
            ))}
          </Facts>
          <Stats>
            {stats.map((s) => (
              <li key={s.label}>
                <CountUp value={s.value} suffix={s.suffix} />
                <span>{s.label}</span>
              </li>
            ))}
          </Stats>
        </div>
      </Side>
    </Grid>
  );
};

export default AboutIntro;
