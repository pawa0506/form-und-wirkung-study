import { describe, expect, it } from "vitest";
import { createInspectionEnvironment } from "./studyLighting";

describe("inspection environment", () => {
  it("illuminates every direction neutrally without dark azimuth sectors", () => {
    const texture = createInspectionEnvironment();
    const { data, width, height } = texture.image;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4;
        expect(data[offset]).toBeGreaterThanOrEqual(0.65);
        expect(data[offset]).toBeLessThanOrEqual(4.05);
        expect(data[offset + 1]).toBe(data[offset]);
        expect(data[offset + 2]).toBe(data[offset]);
      }
    }
    texture.dispose();
  });
  it("has two opposing soft highlights without substantially raising total radiance", () => {
    const texture = createInspectionEnvironment();
    const { data, width, height } = texture.image;
    const sample = (azimuth: number, elevation: number) => {
      const x = Math.floor((azimuth / 360 + 0.5) * width) % width;
      // Inverse of Three's equirectUv: v = asin(direction.y) / PI + 0.5.
      const y = Math.floor((elevation / 180 + 0.5) * height);
      return data[(y * width + x) * 4];
    };
    expect(sample(45, 35) / sample(135, 35)).toBeCloseTo(3, 5);
    expect(sample(-135, 35)).toBe(sample(45, 35));
    expect(sample(45, -35)).toBeLessThan(1);
    expect(sample(135, 80)).toBeGreaterThan(sample(135, -80));
    expect(sample(45, 47)).toBeGreaterThan(sample(135, 47));
    expect(sample(45, 47)).toBeLessThan(3 * sample(135, 47));
    expect(sample(45, 55)).toBe(sample(135, 55));
    let total = 0, area = 0;
    for (let y = 0; y < height; y++) {
      const weight = Math.sin(Math.PI * (y + 0.5) / height);
      for (let x = 0; x < width; x++) {
        total += data[(y * width + x) * 4] * weight;
        area += weight;
      }
    }
    expect(total / area).toBeGreaterThan(1);
    expect(total / area).toBeLessThan(1.1);
    texture.dispose();
  });
});
