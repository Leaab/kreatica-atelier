import Image from "next/image";
import clsx from "clsx";

interface LogoProps {
  /** Show the "Atelier de Création" subtext under the wordmark. */
  withSubtext?: boolean;
  /** Render the wordmark in white (for dark backgrounds). */
  variant?: "dark" | "light";
  className?: string;
  imageClassName?: string;
}

/**
 * Kreatica logo. Uses the real logo image when available and always keeps the
 * colorful Instagram-style underline accent visible.
 */
export default function Logo({
  withSubtext = false,
  variant = "dark",
  className,
  imageClassName,
}: LogoProps) {
  return (
    <div className={clsx("flex flex-col", className)}>
      <div className="flex items-center">
        <Image
          src="/images/logo-kreatica.png"
          alt="Kreatica — Atelier de Création"
          width={160}
          height={44}
          priority
          className={clsx(
            "h-9 w-auto object-contain sm:h-10",
            variant === "light" && "brightness-0 invert",
            imageClassName
          )}
        />
      </div>
      {withSubtext && (
        <span
          className={clsx(
            "mt-1 text-[10px] font-medium uppercase tracking-[0.32em]",
            variant === "light" ? "text-white/70" : "text-charcoal/60"
          )}
        >
          Atelier de Création
        </span>
      )}
    </div>
  );
}
