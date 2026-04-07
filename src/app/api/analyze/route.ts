import { NextRequest, NextResponse } from "next/server";

import type { PetFeatures } from "@/lib/types";

const ANALYZE_MODEL = process.env.OPENAI_ANALYZE_MODEL || "gpt-5-mini";

function createFallbackPetFeatures(): PetFeatures {
  return {
    animalType: "cat",
    breed: "待确认品种",
    furColor: "自然毛色",
    furPattern: "未知花纹",
    eyeColor: "明亮眼睛",
    distinctiveFeatures: ["毛茸茸", "镜头感很好"],
    bodyType: "灵动",
    expression: "友好又好奇",
  };
}

function createFallbackAnalyzeResponse(reason: string) {
  return NextResponse.json({
    features: createFallbackPetFeatures(),
    analyzedAt: new Date().toISOString(),
    fallbackUsed: true,
    fallbackReason: reason,
  });
}

function getOpenAIKey() {
  return process.env.OPENAI_API_KEY?.trim();
}

function normalizePetFeatures(value: unknown): PetFeatures {
  const raw = typeof value === "object" && value ? (value as Record<string, unknown>) : {};

  return {
    animalType: typeof raw.animalType === "string" ? raw.animalType : "cat",
    breed: typeof raw.breed === "string" ? raw.breed : "中华田园猫",
    furColor: typeof raw.furColor === "string" ? raw.furColor : "奶油色",
    furPattern: typeof raw.furPattern === "string" ? raw.furPattern : "双色",
    eyeColor: typeof raw.eyeColor === "string" ? raw.eyeColor : "琥珀色",
    distinctiveFeatures: Array.isArray(raw.distinctiveFeatures)
      ? raw.distinctiveFeatures.filter((item): item is string => typeof item === "string")
      : [],
    bodyType: typeof raw.bodyType === "string" ? raw.bodyType : "圆润",
    expression: typeof raw.expression === "string" ? raw.expression : "亲人又灵动",
  };
}

function extractOutputText(responseBody: Record<string, unknown>) {
  if (typeof responseBody.output_text === "string" && responseBody.output_text) {
    return responseBody.output_text;
  }

  const output = Array.isArray(responseBody.output) ? responseBody.output : [];

  for (const item of output) {
    if (!item || typeof item !== "object") {
      continue;
    }

    const content = Array.isArray((item as { content?: unknown[] }).content)
      ? ((item as { content: unknown[] }).content ?? [])
      : [];

    for (const chunk of content) {
      if (
        chunk &&
        typeof chunk === "object" &&
        (chunk as { type?: string }).type === "output_text" &&
        typeof (chunk as { text?: string }).text === "string"
      ) {
        return (chunk as { text: string }).text;
      }
    }
  }

  return "";
}

export async function POST(request: NextRequest) {
  try {
    const { imageBase64 } = await request.json();

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json({ error: "请先上传宠物照片" }, { status: 400 });
    }

    const apiKey = getOpenAIKey();
    if (!apiKey) {
      return createFallbackAnalyzeResponse("missing_openai_key");
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: ANALYZE_MODEL,
        input: [
          {
            role: "system",
            content: [
              {
                type: "input_text",
                text: [
                  "You analyze pet photos for a Chinese pet community demo.",
                  "Return valid JSON only with camelCase keys.",
                  "The JSON must include animalType, breed, furColor, furPattern, eyeColor, distinctiveFeatures, bodyType, expression.",
                  "Distinctive features must be an array of short strings.",
                ].join(" "),
              },
            ],
          },
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: "请分析这张宠物照片，并给出适合社区宠物名片和形象生成的 JSON 特征。",
              },
              {
                type: "input_image",
                image_url: imageBase64,
                detail: "low",
              },
            ],
          },
        ],
        text: {
          format: {
            type: "json_object",
          },
        },
      }),
    });

    if (!response.ok) {
      console.error("Analyze upstream error:", await response.text());
      return createFallbackAnalyzeResponse("upstream_unavailable");
    }

    const data = (await response.json()) as Record<string, unknown>;
    const outputText = extractOutputText(data);

    if (!outputText) {
      return createFallbackAnalyzeResponse("empty_output");
    }

    let parsedFeatures: unknown;
    try {
      parsedFeatures = JSON.parse(outputText);
    } catch {
      return createFallbackAnalyzeResponse("invalid_json");
    }

    const features = normalizePetFeatures(parsedFeatures);

    return NextResponse.json({
      features,
      analyzedAt: new Date().toISOString(),
      fallbackUsed: false,
    });
  } catch (error) {
    console.error("Analyze error:", error);
    return createFallbackAnalyzeResponse("unexpected_error");
  }
}
