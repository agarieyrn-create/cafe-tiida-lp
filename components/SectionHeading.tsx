import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em]",
          align === "center" && "justify-center",
          isLight ? "text-umi-pale" : "text-umi",
        )}
      >
        <span
          aria-hidden
          className={cn("h-px w-8", isLight ? "bg-umi-pale/60" : "bg-umi/50")}
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 whitespace-pre-line font-mincho text-[1.7rem] leading-[1.5] font-medium tracking-[0.06em] sm:text-[2rem] md:text-[2.35rem]",
          isLight ? "text-suna-light" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "jp-lead mt-5 text-[13.5px] leading-[2] sm:text-sm",
            isLight ? "text-suna/75" : "text-ink-soft",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
