import { describe, expect, it } from "vitest";
import { practiceStimulus, sculptureReferences, studyStimuli, validateStimulusManifest } from "./stimuli";

describe("reference image manifest", () => {
  it("shares four ordered references in each sculpture and keeps the primary database path", () => {
    expect(validateStimulusManifest()).toEqual([]);
    for (const [id, paths] of Object.entries(sculptureReferences)) {
      expect(paths).toHaveLength(4);
      const variants = studyStimuli.filter((stimulus) => stimulus.sculptureId === id);
      expect(variants).toHaveLength(3);
      variants.forEach((stimulus) => {
        expect(stimulus.referenceImagePaths).toBe(paths);
        expect(stimulus.referenceImagePath).toBe(paths[0]);
      });
    }
    expect(practiceStimulus.referenceImagePaths).toBeUndefined();
  });

  it("rejects missing, reversed and inconsistent references", () => {
    const primary = studyStimuli[0].referenceImagePath;
    for (const paths of [undefined, [primary, "second"], [primary, "a", "a", "b"],
      [primary, "a", "b", ""], ["other", "second", "third", "fourth"],
      [primary, "second", "third", "fourth"]]) {
      const changed = studyStimuli.map((stimulus, index) => index ? stimulus : {
        ...stimulus, referenceImagePaths: paths,
      });
      expect(validateStimulusManifest(changed).length).toBeGreaterThan(0);
    }
  });
});
