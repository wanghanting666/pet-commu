import { NextRequest, NextResponse } from "next/server";

import type { PetFeatures } from "@/lib/types";

const IMAGE_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";

function getOpenAIKey() {
  return process.env.OPENAI_API_KEY?.trim();
}

export function buildAvatarPrompt(features: PetFeatures) {
  const details = features.distinctiveFeatures.length
    ? `Highlight these pet-specific details: ${features.distinctiveFeatures.join(", ")}.`
    : "Keep the silhouette readable and the face expressive.";

  return [
    "Create a polished 2.5D avatar for a modern pet community demo.",
    `Subject: a ${features.expression} ${features.animalType} with a ${features.bodyType} body shape.`,
    `Breed cues: ${features.breed}. Coat: ${features.furColor}, pattern: ${features.furPattern}. Eyes: ${features.eyeColor}.`,
    details,
    "Style direction: premium collectible mascot, soft sculpted shading, bright editorial lighting, clean background, centered composition.",
    "The result should feel friendly, social-media ready, and suitable for a profile card.",
  ].join(" ");
}

export async function POST(request: NextRequest) {
  try {
    const { features } = await request.json();

    if (!features || typeof features !== "object") {
      return NextResponse.json({ error: "缺少宠物特征数据" }, { status: 400 });
    }

    const apiKey = getOpenAIKey();
    if (!apiKey) {
      return NextResponse.json(
        { error: "服务端缺少 OPENAI_API_KEY 配置" },
        { status: 500 }
      );
    }

    const prompt = buildAvatarPrompt(features as PetFeatures);
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: IMAGE_MODEL,
        prompt,
        size: "1024x1024",
        quality: "medium",
      }),
    });

    if (!response.ok) {
      console.error("Generate upstream error:", await response.text());
      return NextResponse.json(
        { error: "OpenAI 生成服务暂时不可用，请稍后重试" },
        { status: 502 }
      );
    }

    const data = (await response.json()) as {
      data?: Array<{
        b64_json?: string;
      }>;
    };
    const b64Image = data.data?.[0]?.b64_json;

    if (!b64Image) {
      return NextResponse.json(
        { error: "未收到可用的生成图片，请稍后重试" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      imageDataUrl: `data:image/png;base64,${b64Image}`,
      prompt,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json({ error: "服务器内部错误" }, { status: 500 });
  }
}
