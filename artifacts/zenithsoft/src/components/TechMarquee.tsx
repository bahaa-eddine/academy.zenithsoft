const logoModules = import.meta.glob("@/assets/tech-logos/*", {
  eager: true,
  query: "?url",
  import: "default",
});

const NAME_OVERRIDES: Record<string, string> = {
  nodejs: "Node.js",
  googlecloud: "Google Cloud",
  typescript: "TypeScript",
  tensorflow: "TensorFlow",
  kubernetes: "Kubernetes",
  docker: "Docker",
  python: "Python",
  spring: "Spring",
  react: "React",
};

interface TechLogo {
  src: string;
  name: string;
}

function getLogos(): TechLogo[] {
  return Object.entries(logoModules).map(([path, src]) => {
    const filename = path.split("/").pop() ?? "";
    const key = filename.replace(/\.(png|svg|webp|jpg|jpeg)$/i, "").toLowerCase();
    const name = NAME_OVERRIDES[key] ?? (key.charAt(0).toUpperCase() + key.slice(1));
    return { src: src as string, name };
  });
}

const logos = getLogos();
const doubled = [...logos, ...logos, ...logos];

export function TechMarquee() {
  if (logos.length === 0) return null;

  return (
    <section className="py-10 border-y border-border bg-card/30 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        className="flex items-center gap-16 whitespace-nowrap"
        style={{ animation: `marquee ${logos.length * 4}s linear infinite` }}
      >
        {doubled.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className="flex flex-col items-center gap-2 group flex-shrink-0"
          >
            <img
              src={logo.src}
              alt={logo.name}
              className="w-10 h-10 object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-300 dark:invert"
              title={logo.name}
            />
            <span className="text-xs text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
