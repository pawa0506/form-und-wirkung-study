import { useEffect, useRef, useState } from "react";

export function useViewerFullscreen() {
  const shellRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [native, setNative] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const active = native || expanded;

  useEffect(() => {
    const changed = () => {
      setNative(document.fullscreenElement === shellRef.current);
    };
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    buttonRef.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && expanded) {
        event.preventDefault();
        setExpanded(false);
      }
      if (event.key === "Tab") {
        const buttons = [...(shellRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
      buttonRef.current?.focus({ preventScroll: true });
    };
  }, [active, expanded]);

  const toggle = async () => {
    const shell = shellRef.current;
    if (!shell) return;
    if (document.fullscreenElement === shell) {
      try { await document.exitFullscreen(); } catch { /* Browser Escape remains available. */ }
    } else if (expanded) {
      setExpanded(false);
    } else {
      try {
        if (!shell.requestFullscreen) throw new Error("Fullscreen unavailable");
        await shell.requestFullscreen();
      } catch {
        // Mobile browsers may only support video fullscreen. Keep the same canvas.
        if (shell.isConnected) setExpanded(true);
      }
    }
  };

  return { shellRef, buttonRef, active, expanded, toggle };
}
