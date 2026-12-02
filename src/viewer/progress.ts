export interface AssetProgress {
  phase: "download" | "preparing";
  percent?: number;
  remainingSeconds?: number;
}

/** Measures only reported transfer bytes. Unknown lengths never produce percentages. */
export function createProgressReporter(report: (progress: AssetProgress) => void, now = () => performance.now()) {
  const started = now();
  let lastTime = started, lastBytes = 0, speed = 0, samples = 0;
  return (event: Pick<ProgressEvent, "loaded" | "total" | "lengthComputable">) => {
    const time = now();
    const elapsed = (time - lastTime) / 1000;
    if (event.loaded < lastBytes) { speed = 0; samples = 0; lastBytes = 0; }
    if (elapsed >= 0.25 && event.loaded > lastBytes) {
      const current = (event.loaded - lastBytes) / elapsed;
      speed = samples ? speed * 0.75 + current * 0.25 : current;
      samples++;
      lastTime = time;
      lastBytes = event.loaded;
    }
    if (!event.lengthComputable || !Number.isFinite(event.total) || event.total <= 0 || event.loaded > event.total) {
      report({ phase: "download" });
      return;
    }
    if (event.loaded === event.total) { report({ phase: "preparing" }); return; }
    report({
      phase: "download",
      percent: Math.min(99, Math.floor(event.loaded / event.total * 100)),
      remainingSeconds: samples >= 3 && time - started >= 1500 && speed > 0
        ? Math.max(1, Math.ceil((event.total - event.loaded) / speed)) : undefined,
    });
  };
}
