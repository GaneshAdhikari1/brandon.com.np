import type { Metadata } from "next";
import "./globals.css";
import "./vip.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.brandon.com.np"),
  title: "Your Free VIP Fit & Fabric Pass | Brandon Nepal",
  description: "Custom shirts and suits in Bagbazar, Kathmandu. Request your free body measurement profile and style and fabric consultation.",
  alternates: { canonical: "https://www.brandon.com.np" },
  openGraph: { type: "website", url: "https://www.brandon.com.np", title: "A fit made for you | Brandon Nepal", description: "Request your free VIP Fit & Fabric Pass.", images: [{ url: "/logo.png", alt: "Brandon Nepal" }] },
  twitter: { card: "summary", title: "Brandon Nepal | VIP Fit & Fabric Pass", description: "Free fit and fabric consultation in Bagbazar, Kathmandu.", images: ["/logo.png"] },
  icons: { icon: "/logo.png" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: "Brandon Shirting & Suiting Tailoring Center", url: "https://www.brandon.com.np", address: "Bagbazar, Kathmandu, Nepal", telephone: "+9779860962354" }) }} /></body></html>;
}
