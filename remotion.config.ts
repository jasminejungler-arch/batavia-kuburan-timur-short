import { Config } from "@remotion/cli/config";

// Force ANGLE + SwiftShader WebGL so Three.js 3D terrains render deterministically on GPU-less Linux cloud runners.
Config.setChromiumOpenGlRenderer("swangle");
