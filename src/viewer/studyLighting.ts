import * as THREE from "three";

// One fixed presentation condition for every mesh, including practice meshes.
// Fixed, low-contrast environment supplies diffuse light and specular reflections.
// No per-object exposure, material correction, or additional directional lights.
export const MESH_LIGHTING = Object.freeze({
  environmentIntensity: 1,
  exposure: 1,
  meanRadiance: 1,
  verticalContrast: 0.35,
  reflectionElevationDegrees: 35,
  reflectionAzimuthDegrees: 45,
  reflectionDiameterDegrees: 30,
  reflectionEdgeDegrees: 5,
  reflectionPeakRatio: 3,
});

export function createInspectionEnvironment(): THREE.DataTexture {
  const width = 256;
  const height = 128;
  const data = new Float32Array(width * height * 4);
  const elevation = THREE.MathUtils.degToRad(MESH_LIGHTING.reflectionElevationDegrees);
  const azimuth = THREE.MathUtils.degToRad(MESH_LIGHTING.reflectionAzimuthDegrees);
  const reflectionDirections = [azimuth, azimuth + Math.PI].map((angle) => new THREE.Vector3(
    Math.cos(elevation) * Math.cos(angle),
    Math.sin(elevation),
    Math.cos(elevation) * Math.sin(angle),
  ));
  const outerRadius = THREE.MathUtils.degToRad(MESH_LIGHTING.reflectionDiameterDegrees / 2);
  const innerRadius = outerRadius - THREE.MathUtils.degToRad(MESH_LIGHTING.reflectionEdgeDegrees);
  const direction = new THREE.Vector3();
  for (let y = 0; y < height; y++) {
    // Smooth overhead preference, with a nonzero floor even below the object.
    // Equal RGB channels avoid colored illumination. Reflection patches add light
    // without reducing the minimum illumination in any other direction.
    // DataTexture has flipY=false; Three's equirectUv maps +Y to v=1.
    const up = Math.sin(Math.PI * ((y + 0.5) / height - 0.5));
    const baseRadiance = MESH_LIGHTING.meanRadiance + MESH_LIGHTING.verticalContrast * up;
    const horizontal = Math.sqrt(1 - up * up);
    for (let x = 0; x < width; x++) {
      const longitude = 2 * Math.PI * ((x + 0.5) / width - 0.5);
      direction.set(horizontal * Math.cos(longitude), up, horizontal * Math.sin(longitude));
      let reflection = 0;
      for (const center of reflectionDirections) {
        const angle = Math.acos(THREE.MathUtils.clamp(direction.dot(center), -1, 1));
        reflection += 1 - THREE.MathUtils.smoothstep(angle, innerRadius, outerRadius);
      }
      // Peak is three times the local background, not three times added to it.
      const radiance = baseRadiance * (1 + (MESH_LIGHTING.reflectionPeakRatio - 1) * reflection);
      const offset = (y * width + x) * 4;
      data[offset] = data[offset + 1] = data[offset + 2] = radiance;
      data[offset + 3] = 1;
    }
  }
  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.FloatType);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createStudyLighting(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  isSplat: boolean,
) {
  if (isSplat) {
    // Preserve the existing radiance presentation; splats are not relit meshes.
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    return { dispose: () => {} };
  }

  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = MESH_LIGHTING.exposure;
  const generator = new THREE.PMREMGenerator(renderer);
  const source = createInspectionEnvironment();
  let environment: THREE.WebGLRenderTarget;
  try {
    environment = generator.fromEquirectangular(source);
  } finally {
    source.dispose();
    generator.dispose();
  }
  scene.environment = environment.texture;
  scene.environmentIntensity = MESH_LIGHTING.environmentIntensity;
  // OrbitControls moves the camera, not the mesh. Keep illumination fixed in
  // model/world space so camera motion cannot move diffuse shading over a face.
  scene.environmentRotation.set(0, 0, 0);

  return {
    dispose() {
      scene.environment = null;
      environment.dispose();
    },
  };
}
