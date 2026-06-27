'use client'

import Footer from "@/components/Footer";
import OverlayHeader from "@/components/OverlayHeader";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
});

const MOCK_IMAGES = [
  // Scaler Innovation Lab
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/67e29e31a6a4b0f3852d306a_Untitled%20design%20(1).jpg",
  // Kewaunee International
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/65f57f88932733bcfc487e99_Website%20Project%20images.avif",
  // Schneider Electric
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/65f02ce6fb636d0b1982c3b6_3.webp",
  // Project Blue
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/65f02ca601431b2f666ded12_4.webp",
  // PVR Cinema Koramangala
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/65f7e0dc6f9c6272ea0514d1_Website%20Project%20images.avif",
  // Dock66
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6602b4663ac16a018921cd5e_Website%20Project%20images.avif",
  // Bescom
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/64df23bc35e281900065ab70_20.webp",
  // Schneider Case Study
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/61ca86f993dac14aaa618b68_Schneider-case.avif",
  // Rubenius Impact Strategy
  "https://cdn.prod.website-files.com/61bcac7a8c69b70a365c2b95/6720d61873312b5a0e2097f9_Untitled%20design%20(3).webp",
  // Blog: Psychology of Experience Centers
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6a350fa49df2ae873b4876ea_The%20REDS%20Rubenius%E2%80%99%20Shift%20(69).png",
  // Blog: Tech Experience Center Design
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6a3509af57b83eec23458b3e_The%20REDS%20Rubenius%E2%80%99%20Shift%20(63).png",
  // Blog: World-Class Experience Center
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6a34f118561aa286d8753c73_The%20REDS%20Rubenius%E2%80%99%20Shift%20(55).png",
  // Scrolling Hero Header
  "https://cdn.prod.website-files.com/61bcac7a8c69b70a365c2b95/61c3f74e753d19e73070ac09_scrolling-header.webp",
  // Scaler Innovation Lab texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/67909f6b4eb16d20c1e662f3_1.png",
  // Project Blue texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/65f02caa276871899346b562_5.webp",
  // Schneider Electric texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6228b8302b9c23f432573112_1st%20image%20text_21.webp",
  // PVR Cinema Koramangala texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/61f3b166cdd668171ed169b3_1st%20image%20text_6.avif",
  // Dock66 texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/623eaf0b2f5efe67c43b7f4a_1st%20image%20text_35.avif",
  // Bescom texture
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/623d6793d6174142eb2dbd60_1st%20image%20text_27.avif",
  // Rubenius Home OG Image
  "https://cdn.prod.website-files.com/61bcac7a8c69b70a365c2b95/61cbf96af698c840342fb6a2_Rubenius%20Home.jpg",
];



export default function Home() {
  return (
    <main>
      <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <OverlayHeader />
    </div>
      <div className="h-screen bg-black text-white">
        <Scene avatars={MOCK_IMAGES} />
      </div>
      <Footer />
    </main>
  );
}
