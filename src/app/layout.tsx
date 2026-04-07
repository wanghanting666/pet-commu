import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Pet Commu Demo - AI 宠物社区",
  description:
    "上传宠物照片，生成社区头像，完善宠物名片，并把第一条动态发布到宠物社区。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
