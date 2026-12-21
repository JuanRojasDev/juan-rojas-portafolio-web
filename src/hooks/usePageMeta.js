import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { getWork, titleOf } from "../data/work";
import seo from "../data/seo.json";

/* Titulo, descripcion e idioma de la pestana segun la pagina abierta */
export const usePageMeta = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const project = path.startsWith("/work/") && getWork(path.slice(6));
    const meta = project
      ? {
          title: `${titleOf(project, language)} | Juan Andrés Rojas`,
          description: project.intro[language],
        }
      : (seo.pages[path] || seo.missing)[language];

    document.documentElement.lang = language;
    document.title = meta.title;
    if (meta.description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", meta.description);
    }
  }, [pathname, language]);
};
