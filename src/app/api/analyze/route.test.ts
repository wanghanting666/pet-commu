import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

describe("POST /api/analyze", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns 400 when imageBase64 is missing", async () => {
    const response = await POST(
      new Request("http://localhost/api/analyze", {
        method: "POST",
        body: JSON.stringify({}),
      }) as never
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "请先上传宠物照片",
    });
  });

  it("returns fallback pet features when OPENAI_API_KEY is missing", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ output_text: "{}" }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        })
      );

    const response = await POST(
      new Request("http://localhost/api/analyze", {
        method: "POST",
        body: JSON.stringify({
          imageBase64: "data:image/png;base64,abc123",
        }),
      }) as never
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      fallbackUsed: true,
      fallbackReason: "missing_openai_key",
      features: {
        animalType: "cat",
        breed: "待确认品种",
        furColor: "自然毛色",
        furPattern: "未知花纹",
        eyeColor: "明亮眼睛",
      },
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns fallback pet features when upstream analyze fails", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("upstream failed", {
        status: 502,
      })
    );

    const response = await POST(
      new Request("http://localhost/api/analyze", {
        method: "POST",
        body: JSON.stringify({
          imageBase64: "data:image/png;base64,abc123",
        }),
      }) as never
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      fallbackUsed: true,
      fallbackReason: "upstream_unavailable",
      features: {
        animalType: "cat",
        breed: "待确认品种",
      },
    });
  });
});
