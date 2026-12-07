import { SOCIAL_PROOF } from "@/lib/constant"

export default function MatchedDriversProof({
  className = "",
  tone = "light",
}: {
  className?: string
  tone?: "light" | "on-dark"
}) {
  const textClass =
    tone === "on-dark" ? "text-white/90" : "text-[#4B5563]"
  const countClass =
    tone === "on-dark" ? "text-white" : "text-[#003599]"

  return (
    <p
      className={`flex items-center justify-center gap-2 font-sans text-[0.8rem] leading-snug md:justify-start md:text-[0.85rem] xl:text-[0.95rem] ${textClass} ${className}`}
    >
      <span className="relative mt-0.5 flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F16601]/55" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F16601]" />
      </span>
      <span>
        <span className={`font-bold tabular-nums ${countClass}`}>
          {SOCIAL_PROOF.count}
        </span>{" "}
        {SOCIAL_PROOF.message}
      </span>
    </p>
  )
}
