import { describe, expect, it } from "vitest";

import {
  getNextModuleAfterEvent,
  getVisibleModules,
  isModuleAvailable,
  type MobileModuleKey,
} from "./mobile-modules";

describe("mobile module state", () => {
  it("keeps profile module locked before an avatar is ready", () => {
    const visible = getVisibleModules({
      hasGeneratedAvatar: false,
      hasPublishedPost: false,
    });

    expect(visible.map((module) => module.key)).toEqual<MobileModuleKey[]>([
      "generate",
      "community",
      "growth",
      "profile",
    ]);
    expect(isModuleAvailable("profile", visible)).toBe(false);
  });

  it("unlocks the profile module after avatar generation", () => {
    const visible = getVisibleModules({
      hasGeneratedAvatar: true,
      hasPublishedPost: false,
    });

    expect(isModuleAvailable("profile", visible)).toBe(true);
  });

  it("switches to the next expected module as the user progresses", () => {
    expect(getNextModuleAfterEvent("generate_completed")).toBe("profile");
    expect(getNextModuleAfterEvent("post_published")).toBe("community");
    expect(getNextModuleAfterEvent("manual_reset")).toBe("generate");
  });
});
