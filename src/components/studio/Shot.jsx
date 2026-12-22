import React, { useRef } from "react";
import styled from "styled-components";
import { getLenis } from "./SmoothScroll";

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

/* Con `label` el boton es de texto; sin el, es la miniatura de la captura */
const Shot = ({ shot, labels, label, as: Trigger = ShotButton }) => {
  const dialogRef = useRef(null);

  const open = () => {
    dialogRef.current.showModal();
    getLenis()?.stop();
  };

  return (
    <>
      <Trigger
        type="button"
        onClick={open}
        aria-label={label ? undefined : `${labels.zoom}: ${shot.alt}`}
      >
        {label || (
          <img src={shot.src} alt="" width={shot.w} height={shot.h} loading="lazy" />
        )}
      </Trigger>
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

export default Shot;
