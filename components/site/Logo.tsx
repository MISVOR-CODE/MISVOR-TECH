import Image from "next/image";
import { media } from "@/lib/media";

// The MISVOR gold logo, emblem and wordmark in one transparent image (media.logo).
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block h-11 w-[8.25rem] lg:h-[3.25rem] lg:w-[9.75rem] ${className}`}>
      <Image
        src={media.logo}
        alt={media.logoAlt}
        fill
        sizes="160px"
        className="object-contain object-left drop-shadow-[0_0_14px_rgba(241,217,160,0.35)]"
        priority
      />
    </span>
  );
}
