// Eagerly resolve all expo winter lazy globals to prevent them from being
// accessed outside of test code scope (causing jest-runtime ReferenceError).
// These are lazy getters installed by expo/src/winter/runtime.native.ts.
const expoGlobals = [
  '__ExpoImportMetaRegistry',
  'structuredClone',
  'TextDecoder',
  'TextDecoderStream',
  'TextEncoderStream',
  'URL',
  'URLSearchParams',
];
expoGlobals.forEach((key) => {
  try {
    void globalThis[key];
  } catch {
    // Ignore errors during eager resolution.
  }
});
