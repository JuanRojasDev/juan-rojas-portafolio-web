import React from "react";
import styled from "styled-components";
import { useLanguage } from "../context/LanguageContext";
import Pill from "../components/studio/Pill";
import { RevealText, RevealBlock } from "../components/studio/Reveal";
import { Page, Shell, PageHead, PageTitle } from "../components/studio/Layout";

/* Ocupa toda la pantalla para que el pie no se asome cortado */
const FullPage = styled(Page)`
  min-height: 100vh;
`;

const Text = styled.p`
  max-width: 34ch;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: clamp(1.15rem, 1.7vw, 1.5rem);
  line-height: 1.4;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-bottom: var(--section);
`;

const NotFound = () => {
  const { translate } = useLanguage();

  return (
    <FullPage>
      <Shell>
        <PageHead>
          <PageTitle>
            <RevealText delay={0.05}>{translate("studio.missing_title")}</RevealText>
          </PageTitle>
          <RevealBlock delay={0.2} y={20}>
            <Text>{translate("studio.missing_text")}</Text>
          </RevealBlock>
        </PageHead>
        <Actions>
          <Pill to="/work">{translate("studio.missing_work")}</Pill>
          <Pill to="/">{translate("studio.missing_home")}</Pill>
        </Actions>
      </Shell>
    </FullPage>
  );
};

export default NotFound;
