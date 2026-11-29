const headingStyles = {
  h2: "mb-5 mt-20 scroll-mt-24 text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] text-foreground first:mt-0 sm:text-[2rem]",
  h3: "mb-4 mt-14 scroll-mt-24 text-[1.35rem] font-semibold leading-snug tracking-[-0.025em] text-foreground sm:text-[1.5rem]",
  h4: "mb-3 mt-11 scroll-mt-24 text-lg font-semibold tracking-tight text-foreground",
};

function resolveImageSource(src) {
  return typeof src === "string" ? src : src?.src;
}

export function Figure({ src, alt = "", caption, className = "" }) {
  return (
    <figure className={`my-10 ${className}`}>
      {/* Local MDX media paths are trusted portfolio content. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolveImageSource(src)}
        alt={alt}
        className="m-0 h-auto w-full rounded-2xl border border-border bg-white shadow-sm"
        loading="lazy"
      />
      {caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function WideFigure(props) {
  return <Figure {...props} className={`article-wide ${props.className ?? ""}`} />;
}

export function Mark({ children }) {
  return (
    <mark className="rounded-[0.25em] bg-clay-100 px-1 py-0.5 font-normal text-inherit decoration-clone dark:bg-clay-900/70">
      {children}
    </mark>
  );
}

export function KeyPoint({ title = "Key point", children }) {
  return (
    <aside className="not-prose my-10 rounded-2xl border border-clay-300/50 bg-clay-50/60 px-5 py-5 dark:border-clay-800 dark:bg-clay-950/35">
      <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay-700 dark:text-clay-300">{title}</p>
      <div className="mt-2 text-[0.98rem] leading-7 text-foreground/85 [&>p]:m-0">{children}</div>
    </aside>
  );
}

export function PullQuote({ children }) {
  return (
    <blockquote className="not-prose article-wide my-10 border-y border-border py-6 text-center text-xl font-medium leading-[1.4] tracking-[-0.025em] text-foreground sm:my-14 sm:px-8 sm:py-8 sm:text-3xl">
      {children}
    </blockquote>
  );
}

export function Steps({ children }) {
  return <div className="not-prose my-10 space-y-3 [counter-reset:step]">{children}</div>;
}

export function Step({ title, children }) {
  return (
    <section className="relative rounded-2xl border border-border/80 bg-muted/20 py-5 pl-16 pr-5 [counter-increment:step]">
      <span className="absolute left-5 top-5 grid size-7 place-items-center rounded-full bg-foreground font-mono text-xs text-background before:content-[counter(step)]" aria-hidden="true" />
      <h4 className="text-base font-semibold text-foreground">{title}</h4>
      <div className="mt-2 text-sm leading-7 text-muted-foreground [&>p]:m-0">{children}</div>
    </section>
  );
}

export function Video({
  src,
  poster,
  caption,
  autoPlay = false,
  loop = false,
  title = "Article video",
}) {
  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
        <video
          className="m-0 block h-auto w-full"
          src={resolveImageSource(src)}
          poster={resolveImageSource(poster)}
          controls
          playsInline
          muted={autoPlay}
          autoPlay={autoPlay}
          loop={loop}
          preload="metadata"
          aria-label={title}
        >
          Your browser does not support embedded video.
        </video>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function MetricGrid({ children }) {
  return (
    <div className="not-prose my-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>
  );
}

export function Flow({ children }) {
  return (
    <div className="not-prose my-8 grid gap-3 rounded-2xl border border-border bg-muted/25 p-4 sm:p-5">
      {children}
    </div>
  );
}

export function FlowStep({ number, title, children }) {
  return (
    <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 rounded-xl border border-border/70 bg-background p-4 shadow-sm">
      <span className="flex size-8 items-center justify-center rounded-full bg-clay-100 text-sm font-bold text-clay-800 dark:bg-clay-900 dark:text-clay-200">
        {number}
      </span>
      <div>
        <p className="m-0 font-semibold text-foreground">{title}</p>
        <div className="mt-1 text-sm leading-6 text-muted-foreground [&>*]:m-0">{children}</div>
      </div>
    </div>
  );
}

export function Metric({ value, label }) {
  return (
    <span className="my-4 inline-flex min-w-40 flex-col rounded-2xl border border-border bg-muted/35 px-5 py-4 align-top">
      <strong className="text-2xl font-bold tracking-tight text-foreground">{value}</strong>
      <span className="mt-1 text-sm text-muted-foreground">{label}</span>
    </span>
  );
}

export const mdxComponents = {
  Figure,
  WideFigure,
  Diagram: Figure,
  Video,
  Mark,
  KeyPoint,
  PullQuote,
  Steps,
  Step,
  Metric,
  MetricGrid,
  Flow,
  FlowStep,
  h2: ({ children, ...props }) => (
    <h2 className={headingStyles.h2} {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3 className={headingStyles.h3} {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, ...props }) => (
    <h4 className={headingStyles.h4} {...props}>
      {children}
    </h4>
  ),
  a: ({ children, href, ...props }) => {
    const external = href?.startsWith("http");

    return (
      <a
        href={href}
        className="font-medium text-clay-700 underline decoration-clay-300 decoration-[1.5px] underline-offset-[0.22em] transition-colors hover:text-clay-600 dark:text-clay-300 dark:decoration-clay-700"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
  strong: ({ children, ...props }) => (
    <strong
      className="box-decoration-clone rounded-[0.22em] bg-clay-100/65 px-1 py-0.5 font-normal text-foreground dark:bg-clay-950/70"
      style={{ fontWeight: 400 }}
      {...props}
    >
      {children}
    </strong>
  ),
  table: ({ children, ...props }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-border shadow-sm">
      <table className="my-0 w-full min-w-[720px] text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead className="bg-muted/70" {...props}>
      {children}
    </thead>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border-b border-border px-4 py-3 font-semibold text-foreground"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="border-b border-border/70 px-4 py-3 align-top leading-relaxed"
      {...props}
    >
      {children}
    </td>
  ),
  img: ({ alt, src, ...props }) => (
    // The MDX source is maintained locally, so its image paths are trusted.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt ?? ""}
      src={resolveImageSource(src)}
      className="my-10 h-auto w-full rounded-2xl border border-border bg-white shadow-sm"
      loading="lazy"
      {...props}
    />
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-10 border-l-2 border-clay-400 bg-transparent py-1 pl-6 text-[1.08em] italic leading-8 text-foreground"
      {...props}
    >
      {children}
    </blockquote>
  ),
};
