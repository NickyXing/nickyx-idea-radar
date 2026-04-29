import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NickyX 出海选题雷达',
  description: '输入一个方向，生成适合个人开发者做的英文出海网站选题。',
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
