import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

describe("POST /api/generate", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns 400 when features are missing", async () => {
    const response = await POST(
      new Request("http://localhost/api/generate", {
        method: "POST",
        body: JSON.stringify({}),
      }) as never
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "缺少宠物特征数据",
    });
  });

  it("returns a configuration error before calling upstream when OPENAI_API_KEY is missing", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(
          JSON.stringify({
            data: [{ b64_json: "abc123" }],
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
      );

    const response = await POST(
      new Request("http://localhost/api/generate", {
        method: "POST",
        body: JSON.stringify({
          features: {
            animalType: "dog",
            breed: "Corgi",
            furColor: "golden",
            furPattern: "bicolor",
            eyeColor: "brown",
            distinctiveFeatures: ["short legs"],
            bodyType: "compact",
            expression: "joyful",
          },
        }),
      }) as never
    );

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: "服务端缺少 OPENAI_API_KEY 配置",
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
