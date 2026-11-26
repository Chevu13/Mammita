import Image from "next/image";
import logo from "@/assets/images/logo.png";

// shortcut: logo je avatar sa Instagrama (150 px izvor) — zameniti vektorskim fajlom od vlasnika za veće prikaze.
export function Logo({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-paper shadow-[0_2px_12px_rgba(23,19,16,.18)] ring-1 ring-ink/10 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* multiply pretapa belu pozadinu avatara u krem boju papira */}
      <Image src={logo} alt="Mammita Pizzeria" fill sizes={`${size}px`} className="scale-[1.06] object-cover mix-blend-multiply" />
    </span>
  );
}
