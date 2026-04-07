import { createDefaultDemoState, parseStoredDemoState } from "./demo-state";
import type { DemoState } from "./types";

export const DEMO_STORAGE_KEY = "pet-commu-demo-state";

export function loadDemoState(): DemoState {
  if (typeof window === "undefined") {
    return createDefaultDemoState();
  }

  return parseStoredDemoState(window.localStorage.getItem(DEMO_STORAGE_KEY));
}

export function saveDemoState(state: DemoState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
}
