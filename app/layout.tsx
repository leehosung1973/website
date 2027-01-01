import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Bloom AI | AI를 배우는 가장 실용적인 방법', description: '기업과 기관을 위한 바이브코딩 실무 교육. 아이디어를 실제 프로젝트로 만드는 Bloom AI의 맞춤형 AI 교육을 만나보세요.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="ko"><body>{children}</body></html>; }
