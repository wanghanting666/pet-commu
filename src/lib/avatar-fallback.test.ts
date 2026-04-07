import { describe, expect, it } from "vitest";

import { createFallbackCommunityAvatar } from "./avatar-fallback";

describe("createFallbackCommunityAvatar", () => {
  it("wraps the uploaded image in a community-style avatar data url", () => {
    const uploadedImage = "data:image/png;base64,abc123";
    const result = createFallbackCommunityAvatar({
      sourceImage: uploadedImage,
      petName: "Lucky",
    });

    expect(result.startsWith("data:image/svg+xml;charset=UTF-8,")).toBe(true);

    const svg = decodeURIComponent(result.replace("data:image/svg+xml;charset=UTF-8,", ""));
    expect(svg).toContain(uploadedImage);
    expect(svg).toContain(">Lu<");
  });
});
