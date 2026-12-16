import type { Metadata } from "next";
import { BrandHeader } from "@/components/VipElements";
export const metadata: Metadata = { title: "VIP Pass Requested | Brandon Nepal", robots: { index: false, follow: false }, alternates: { canonical: "https://www.brandon.com.np/thank-you" } };
export default function ThankYou() {
  const videoId = process.env.NEXT_PUBLIC_VIMEO_ID;
  const validVideo = videoId && /^\d+$/.test(videoId);
  const text = "Hi, I just submitted the form for the VIP Fit & Fabric Pass. I'd like to know the next steps.";
  return <div className="vip-site"><BrandHeader /><main id="main" className="vip-thanks vip-wrap"><p className="vip-kicker">YOUR NEXT STEP</p><h1>Congratulations!<br /><span>Your VIP Pass is requested.</span></h1><p>We will contact you on WhatsApp to confirm your slot.</p>{validVideo && <div className="vip-video"><iframe src={`https://player.vimeo.com/video/${videoId}?autoplay=0&dnt=1`} title="Brandon Nepal — your next steps" allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" /></div>}<a className="vip-button vip-whatsapp" href={`https://wa.me/9779860962354?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Message Us on WhatsApp</a></main></div>;
}
