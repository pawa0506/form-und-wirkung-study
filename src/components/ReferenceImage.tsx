import { useEffect, useRef, useState } from "react";
import { useViewerFullscreen } from "../viewer/useViewerFullscreen";
import { FullscreenButton } from "./FullscreenButton";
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
  const fullscreen = useViewerFullscreen();
  const [counterVisible, setCounterVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function showCounter() {
    setCounterVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCounterVisible(false), 3000);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  function changeView(direction: number) {
    setSelected((index) => (index + direction + images.length) % images.length);
    setFailed(false);
    showCounter();
  }
  return (
    <figure ref={fullscreen.shellRef} className={`reference-card${fullscreen.expanded ? " viewer-expanded" : ""}`} aria-label={t.reference}>
      {failed ? (
        <div className="reference-fallback" role="alert">
          <ImageOff size={24} />
          <span>{t.referenceError}</span>
          <button type="button" className="button button-ghost" onClick={() => setFailed(false)}>{t.retry}</button>
        </div>
      ) : (
        <ZoomableReference key={images[selected]} language={language} src={resolvePublicPath(images[selected])} alt={images.length > 1 ? `${t.reference} – ${t.view} ${selected + 1}` : t.reference} onError={() => setFailed(true)} fullscreenButton={<FullscreenButton fullscreen={fullscreen} language={language} />} />
      )}
        {images.length > 1 && (
          <div className="reference-options" role="group" aria-label={t.chooseView}>
            <button type="button" aria-label={t.previousView}
              onClick={() => changeView(-1)}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <span className={`reference-counter${counterVisible ? "" : " counter-hidden"}`} role="status" aria-live="polite" aria-atomic="true">
              {t.view} {selected + 1} / {images.length}
            </span>
            <button type="button" aria-label={t.nextView}
              onClick={() => changeView(1)}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        )}
      {failed && <div className="reference-error-fullscreen"><FullscreenButton fullscreen={fullscreen} language={language} /></div>}
    </figure>
  );
}
