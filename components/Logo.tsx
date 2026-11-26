import Image from "next/image";
import logo from "@/assets/images/logo.png";

// Logo sa Wolt stranice lokala (1080 px izvor). Za štampu i velike formate tražiti vektorski fajl od vlasnika.
export function Logo({ size = 56, className = "", priority = false }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-paper shadow-[0_2px_12px_rgba(23,19,16,.18)] ring-1 ring-ink/10 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* multiply pretapa belu pozadinu avatara u krem boju papira */}
      <Image src={logo} alt="Mammita Pizzeria" fill priority={priority} sizes={`${size}px`} className="object-cover mix-blend-multiply" />
    </span>
  );
}
