import { useEffect, useState } from "react";

const logoModules = import.meta.glob("@/assets/tech-logos/*", {
  eager: true,
  query: "?url",
  import: "default",
});

interface TechLogo {
  src: string;
  name: string;
}

function getLogos(): TechLogo[] {
  return Object.entries(logoModules).map(([path, src]) => {
    const filename = path.split("/").pop() ?? "";
    const name = filename.replace(/\.(png|svg|webp|jpg|jpeg)$/i, "");
    const pretty = name.charAt(0).toUpperCase() + name.slice(1);
    return { src: src as string, name: pretty };
  });
}

export function TechMarquee() {
  const [logos, setLogos] = useState<TechLogo[]>([]);

  useEffect(() => {
    setLogos(getLogos());
  }, []);

  if (logos.length === 0) return null;

  const doubled = [...logos, ...logos, ...logos];

  return (
    <section className="py-12 border-y border-border bg-card/30 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        className="flex items-center gap-16 whitespace-nowrap"
        style={{
          animation: `marquee ${logos.length * 4}s linear infinite`,
        }}
      >
        {doubled.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className="flex flex-col items-center gap-2 group flex-shrink-0"
          >
            <img
              src={logo.src}
              alt={logo.name}
              className="w-10 h-10 object-contain opacity-40 group-hover:opacity-90 transition-opacity duration-300 filter invert dark:invert-0"
              title={logo.name}
            />
            <span className="text-xs text-muted-foreground/50 group-hover:text-muted-foreground transition-colors capitalize">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
