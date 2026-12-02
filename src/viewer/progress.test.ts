import { describe, expect, it } from "vitest";
import { createProgressReporter, type AssetProgress } from "./progress";

describe("download progress", () => {
  it("never invents percentages or estimates for unknown sizes", () => {
    const updates: AssetProgress[] = [];
    const report = createProgressReporter(value => updates.push(value), () => 0);
    report({ loaded: 200, total: 0, lengthComputable: false });
    report({ loaded: 200, total: 100, lengthComputable: true });
    expect(updates).toEqual([{ phase: "download" }, { phase: "download" }]);
  });
  it("requires multiple timed samples and smooths changes in transfer speed", () => {
    let time = 0;
    let latest: AssetProgress = { phase: "download" };
    const report = createProgressReporter(value => { latest = value; }, () => time);
    time = 500; report({ loaded: 100, total: 2000, lengthComputable: true });
    expect(latest.remainingSeconds).toBeUndefined();
    time = 1000; report({ loaded: 200, total: 2000, lengthComputable: true });
    time = 1500; report({ loaded: 300, total: 2000, lengthComputable: true });
    expect(latest).toEqual({ phase: "download", percent: 15, remainingSeconds: 9 });
    time = 2000; report({ loaded: 700, total: 2000, lengthComputable: true });
    expect(latest.remainingSeconds).toBe(4);
  });
  it("reports preparation rather than pretending 100% is ready", () => {
    let latest: AssetProgress | undefined;
    const report = createProgressReporter(value => { latest = value; });
    report({ loaded: 100, total: 100, lengthComputable: true });
    expect(latest).toEqual({ phase: "preparing" });
  });
});
