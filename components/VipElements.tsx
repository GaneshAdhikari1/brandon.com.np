import Image from "next/image";
export function BrandHeader() { return <header className="vip-header"><Image src="/logo.png" alt="Brandon Nepal" width={104} height={104} priority /></header>; }
export function PassButton() { return <a className="vip-button" href="#form">Get My Free VIP Pass</a>; }
export function PhotoSlot({ name }: { name: string }) {
  // TODO(client): Replace each marked slot with a real finished garment photo using next/image and descriptive alt text.
  return <div className="vip-photo"><span aria-hidden="true">✂</span><p>YOUR {name.toUpperCase()} PHOTO HERE</p><small>TODO(client): add a real finished garment photo</small></div>;
}
