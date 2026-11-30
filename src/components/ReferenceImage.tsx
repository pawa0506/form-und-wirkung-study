import { useState } from "react";
import { ZoomableReference } from "./ZoomableReference";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { getCopy } from "../config/copy";
import { resolvePublicPath } from "../lib/paths";
import type { Language } from "../types/study";

export function ReferenceImage({ path, paths, language }: { path: string; paths?: readonly string[]; language: Language }) {
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState(false);
  const images = paths?.length ? paths : [path];
  const t = getCopy(language);
  function changeView(direction: number) {
    setSelected((index) => (index + direction + images.length) % images.length);
    setFailed(false);
  }
  return (
    <figure className="reference-card" aria-label={t.reference}>
      {failed ? (
        <div className="reference-fallback" role="alert">
          <ImageOff size={24} />
          <span>{language === "de" ? "Referenzbild nicht verfügbar" : "Reference image unavailable"}</span>
          <button type="button" className="button button-ghost" onClick={() => setFailed(false)}>{t.retry}</button>
        </div>
      ) : (
        <ZoomableReference key={images[selected]} language={language} src={resolvePublicPath(images[selected])} alt={images.length > 1 ? `${t.reference} – ${language === "de" ? "Ansicht" : "View"} ${selected + 1}` : t.reference} onError={() => setFailed(true)} />
      )}
        {images.length > 1 && (
          <div className="reference-options" role="group" aria-label={language === "de" ? "Referenzansicht auswählen" : "Choose reference view"}>
            <button type="button" aria-label={language === "de" ? "Vorherige Ansicht" : "Previous view"}
              onClick={() => changeView(-1)}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <span className="reference-counter" role="status" aria-live="polite" aria-atomic="true">
              {language === "de" ? "Ansicht " : "View "}{selected + 1} / {images.length}
            </span>
            <button type="button" aria-label={language === "de" ? "Nächste Ansicht" : "Next view"}
              onClick={() => changeView(1)}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        )}
    </figure>
  );
}
