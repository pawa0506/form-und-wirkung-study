import type { Stimulus } from "../types/study";

export const sculptureReferences = {
  "sculpture-01": [1, 2, 3, 4].map((view) => `/assets/sculptures/sculpture-01/Bronzi${view}.jpeg`),
  "sculpture-02": [1, 2, 3, 4].map((view) => `/assets/sculptures/sculpture-02/Zerrissen${view}.jpeg`),
  "sculpture-03": [1, 2, 3, 4].map((view) => `/assets/sculptures/sculpture-03/Musi${view}.jpeg`),
} as const;

// Internal method labels are intentionally confined to configuration and admin UI.
// Remove `isPlaceholder` only after the corresponding final asset has been added.
export const studyStimuli: Stimulus[] = [
  {
    id: "sculpture-01-variant-a",
    sculptureId: "sculpture-01",
    sculptureNameInternal: "Bronzemann",
    hiddenVariantId: "variant-a",
    hiddenVariantLabel: "3D Gaussian Splatting",
    assetType: "splat-ply",
    assetPath: "/assets/sculptures/sculpture-01/variant-a/BronzemannOhneMaske3M50KBereinigt.ply",
    referenceImagePath: sculptureReferences["sculpture-01"][0],
    referenceImagePaths: sculptureReferences["sculpture-01"],
    rendererType: "splat",
    initialRotation: [Math.PI, (70 * Math.PI) / 180, 0],
  },
  {
    id: "sculpture-01-variant-b",
    sculptureId: "sculpture-01",
    sculptureNameInternal: "Bronzemann",
    hiddenVariantId: "variant-b",
    hiddenVariantLabel: "Hunyuan3D 2.1",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-01/variant-b/BigBronzi.glb",
    referenceImagePath: sculptureReferences["sculpture-01"][0],
    referenceImagePaths: sculptureReferences["sculpture-01"],
    rendererType: "mesh",
    initialRotation: [0, (40 * Math.PI) / 180, 0],
  },
  {
    id: "sculpture-01-variant-c",
    sculptureId: "sculpture-01",
    sculptureNameInternal: "Bronzemann",
    hiddenVariantId: "variant-c",
    hiddenVariantLabel: "TRELLIS.2",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-01/variant-c/BronziStimulus_Textured_00001_.glb",
    referenceImagePath: sculptureReferences["sculpture-01"][0],
    referenceImagePaths: sculptureReferences["sculpture-01"],
    rendererType: "mesh",
    initialRotation: [0, (315 * Math.PI) / 180, 0],
  },
  {
    id: "sculpture-02-variant-a",
    sculptureId: "sculpture-02",
    sculptureNameInternal: "InZerrissenheit",
    hiddenVariantId: "variant-a",
    hiddenVariantLabel: "Hunyuan3D 2.1",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-02/variant-a/BigZerrissenheit.glb",
    referenceImagePath: sculptureReferences["sculpture-02"][0],
    referenceImagePaths: sculptureReferences["sculpture-02"],
    rendererType: "mesh",
    initialRotation: [0, (25 * Math.PI) / 180, 0],
  },
  {
    id: "sculpture-02-variant-b",
    sculptureId: "sculpture-02",
    sculptureNameInternal: "InZerrissenheit",
    hiddenVariantId: "variant-b",
    hiddenVariantLabel: "TRELLIS.2",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-02/variant-b/ZerrissenheitStimulus1_Textured_00001_.glb",
    referenceImagePath: sculptureReferences["sculpture-02"][0],
    referenceImagePaths: sculptureReferences["sculpture-02"],
    rendererType: "mesh",
   initialRotation: [0, (205 * Math.PI) / 180, 0],
   
  },
  {
    id: "sculpture-02-variant-c",
    sculptureId: "sculpture-02",
    sculptureNameInternal: "InZerrissenheit",
    hiddenVariantId: "variant-c",
    hiddenVariantLabel: "3D Gaussian Splatting",
    assetType: "splat-ply",
    assetPath: "/assets/sculptures/sculpture-02/variant-c/InZerrissenheit3m50kOhneMaske4kBereiningt.ply",
    referenceImagePath: sculptureReferences["sculpture-02"][0],
    referenceImagePaths: sculptureReferences["sculpture-02"],
    rendererType: "splat",
    initialRotation: [Math.PI, (50 * Math.PI) / 180, 0],
    
  },
  {
    id: "sculpture-03-variant-a",
    sculptureId: "sculpture-03",
    sculptureNameInternal: "Stadtmusikanten",
    hiddenVariantId: "variant-a",
    hiddenVariantLabel: "TRELLIS.2",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-03/variant-a/MusikantenStimulus_Textured_00001_.glb",
    referenceImagePath: sculptureReferences["sculpture-03"][0],
    referenceImagePaths: sculptureReferences["sculpture-03"],
    rendererType: "mesh",
    initialRotation: [0, (270 * Math.PI) / 180, 0],
    
  },
  {
    id: "sculpture-03-variant-b",
    sculptureId: "sculpture-03",
    sculptureNameInternal: "Stadtmusikanten",
    hiddenVariantId: "variant-b",
    hiddenVariantLabel: "3D Gaussian Splatting",
    assetType: "splat-ply",
    assetPath: "/assets/sculptures/sculpture-03/variant-b/Stadtmusikanten3M50kohneMaskeMitNachbearbeitung.ply",
    referenceImagePath: sculptureReferences["sculpture-03"][0],
    referenceImagePaths: sculptureReferences["sculpture-03"],
    rendererType: "splat",
    initialRotation: [Math.PI, (140 * Math.PI) / 180, 0],
  },
  {
    id: "sculpture-03-variant-c",
    sculptureId: "sculpture-03",
    sculptureNameInternal: "Stadtmusikanten",
    hiddenVariantId: "variant-c",
    hiddenVariantLabel: "Hunyuan3D 2.1",
    assetType: "glb",
    assetPath: "/assets/sculptures/sculpture-03/variant-c/BigMusi.glb",
    referenceImagePath: sculptureReferences["sculpture-03"][0],
    referenceImagePaths: sculptureReferences["sculpture-03"],
    rendererType: "mesh",
  },
];

export const practiceStimulus: Stimulus = {
  id: "practice-neutral-01",
  sculptureId: "practice",
  sculptureNameInternal: "Practice object",
  hiddenVariantId: "practice",
  hiddenVariantLabel: "Practice only — never persisted",
  assetType: "glb",
  assetPath: "/assets/practice/model/practice.glb",
  referenceImagePath: "/assets/practice/reference.svg",
  rendererType: "mesh",
  isPlaceholder: true,
  placeholderShape: "study",
};

export const stimulusById = new Map(studyStimuli.map((stimulus) => [stimulus.id, stimulus]));
export const internalVariantLabelByStimulusId = new Map(
  studyStimuli.map((stimulus) => [stimulus.id, stimulus.hiddenVariantLabel]),
);
export const internalVariantLabelByModel = new Map(
  studyStimuli.map((stimulus) => [`${stimulus.sculptureId}::${stimulus.hiddenVariantId}`, stimulus.hiddenVariantLabel]),
);

export function validateStimulusManifest(stimuli: Stimulus[] = studyStimuli): string[] {
  const errors: string[] = [];
  const grouped = new Map<string, Stimulus[]>();
  stimuli.forEach((stimulus) => {
    grouped.set(stimulus.sculptureId, [...(grouped.get(stimulus.sculptureId) ?? []), stimulus]);
  });

  if (grouped.size !== 3) errors.push("The manifest must contain exactly three sculpture blocks.");
  if (stimuli.length !== 9) errors.push("The manifest must contain exactly nine real stimuli.");

  grouped.forEach((block, sculptureId) => {
    if (block.some((stimulus) => !stimulus.referenceImagePaths
      || stimulus.referenceImagePaths.length !== 4
      || new Set(stimulus.referenceImagePaths).size !== 4
      || stimulus.referenceImagePaths.some((path) => !path.trim())
      || stimulus.referenceImagePaths[0] !== stimulus.referenceImagePath)) {
      errors.push(`${sculptureId} must have four distinct references with the primary image first.`);
    }
    if (new Set(block.map((stimulus) => JSON.stringify(stimulus.referenceImagePaths))).size !== 1) {
      errors.push(`${sculptureId} must share all four reference images across all variants.`);
    }
    if (block.length !== 3) errors.push(`${sculptureId} must contain exactly three variants.`);
    if (new Set(block.map((stimulus) => stimulus.hiddenVariantId)).size !== block.length) {
      errors.push(`${sculptureId} contains duplicate hidden variant IDs.`);
    }
    if (new Set(block.map((stimulus) => stimulus.referenceImagePath)).size !== 1) {
      errors.push(`${sculptureId} must use one shared reference image.`);
    }
  });

  if (new Set(stimuli.map((stimulus) => stimulus.id)).size !== stimuli.length) {
    errors.push("Stimulus IDs must be unique.");
  }

  stimuli.forEach((stimulus) => {
    const compatible = stimulus.rendererType === "splat"
      ? stimulus.assetType === "splat-ply"
      : stimulus.assetType === "glb" || stimulus.assetType === "obj";
    if (!compatible) errors.push(`${stimulus.id} has an incompatible asset and renderer type.`);
  });

  return errors;
}
