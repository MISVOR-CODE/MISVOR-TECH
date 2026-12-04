import Image from "next/image";
import { media } from "@/lib/media";

// The MISVOR gold logo, emblem and wordmark in one transparent image (media.logo).
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block h-10 w-[115px] lg:h-[46px] lg:w-[132px] ${className}`}>
      <Image
        src={media.logo}
        alt={media.logoAlt}
        fill
        sizes="132px"
        className="object-contain object-left drop-shadow-[0_0_14px_rgba(241,217,160,0.35)]"
        priority
      />
    </span>
  );
}
