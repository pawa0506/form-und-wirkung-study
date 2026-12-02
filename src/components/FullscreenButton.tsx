import { Maximize, Minimize } from "lucide-react";
import { getCopy } from "../config/copy";
import type { Language } from "../types/study";
import type { useViewerFullscreen } from "../viewer/useViewerFullscreen";

export function FullscreenButton({ fullscreen, language }: {
  fullscreen: ReturnType<typeof useViewerFullscreen>; language: Language;
}) {
  const t = getCopy(language);
  const label = fullscreen.active ? t.exitFullscreen : t.fullscreen;
  return <button ref={fullscreen.buttonRef} type="button" className="reset-button fullscreen-button"
    onClick={() => void fullscreen.toggle()} title={label} aria-label={label} aria-pressed={fullscreen.active}>
    {fullscreen.active ? <Minimize size={21} aria-hidden="true" /> : <Maximize size={21} aria-hidden="true" />}
  </button>;
}
