"use client";

type Entry = {
  date: string;
  read: string;
  title: string;
  excerpt: string;
  img: string;
  preview: string;
  tag: string;
};

const entries: Entry[] = [
  {
    date: "12 Mar 2026",
    read: "6 min read",
    title: "On shooting the Hunza light without fighting it",
    excerpt:
      "High-altitude weddings taught me that the mountains choose your frame before you do. Notes from three days above Attabad.",
    img: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=1400&q=80",
    preview:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    tag: "Field Notes",
  },
  {
    date: "27 Feb 2026",
    read: "4 min read",
    title: "The quiet frame — why I stopped chasing the grand shot",
    excerpt:
      "A short essay on restraint, and the small gestures that carry more weight than any staged portrait ever will.",
    img: "https://images.unsplash.com/photo-1529634310410-0c3b9ac0c1db?auto=format&fit=crop&w=1400&q=80",
    preview:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=800&q=80",
    tag: "Essay",
  },
  {
    date: "08 Feb 2026",
    read: "9 min read",
    title: "Lahore nikah at blue hour — behind the film",
    excerpt:
      "A long breakdown of the Khan nikah shoot: lighting, timings, the one lens I refused to put down, and what I'd do differently.",
    img: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=80",
    preview:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    tag: "Breakdown",
  },
  {
    date: "19 Jan 2026",
    read: "3 min read",
    title: "Archiving weddings — film, grain and the forever print",
    excerpt:
      "Why every couple walks away with a physical archive, and how the printed object still outlives every hard drive I own.",
    img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1400&q=80",
    preview:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    tag: "Craft",
  },
];

export default function Journal() {
  return (
    <section
      id="journal"
      className="section theme-dark py-20 md:py-32 relative"
      data-parallax="0.05"
    >
      <div className="container flex flex-col gap-12 md:gap-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex items-center gap-4 para-m opacity-70">
            <span className="font-serif-italic">The Journal</span>
            <span>—</span>
            <span>Insights</span>
          </div>
          <div className="flex items-center gap-3 para-m opacity-70">
            <span>04 / 04</span>
            <span className="triangle" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <h3 className="heading-m md:heading-l reveal max-w-[18ch]">
            Notes from the <span className="font-serif-italic">edge</span> of
            the frame.
          </h3>
          <p className="para-l opacity-70 max-w-[42ch] reveal">
            Short essays, breakdowns and field notes from the road. Written
            slowly, between weddings and the next flight out.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {entries.map((e, i) => (
            <article
              key={i}
              className="group flex flex-col gap-5 reveal"
              data-preview={e.preview}
              data-preview-label={e.title}
            >
              <a href="#" className="flex flex-col gap-5">
                <div
                  className="relative overflow-hidden rounded-[2px]"
                  data-parallax="0.05"
                  style={{ aspectRatio: "4/5" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={e.img}
                    alt={e.title}
                    className="parallax-img reveal-img"
                  />
                  <span
                    className="absolute left-3 top-3 para-xs px-2 py-1"
                    style={{
                      background: "rgba(10,8,7,0.55)",
                      border: "1px solid rgba(244,239,231,0.2)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {e.tag}
                  </span>
                </div>

                <div className="flex items-center gap-3 para-xs opacity-65">
                  <span>{e.date}</span>
                  <span
                    className="inline-block"
                    style={{
                      width: "3px",
                      height: "3px",
                      background: "currentColor",
                      borderRadius: "50%",
                    }}
                  />
                  <span>{e.read}</span>
                </div>

                <h4 className="para-l leading-snug underline-link max-w-[22ch]">
                  {e.title}
                </h4>

                <p className="para-m opacity-65 max-w-[32ch]">{e.excerpt}</p>

                <span className="para-xs opacity-70 inline-flex items-center gap-2">
                  <span>Read the piece</span>
                  <span>→</span>
                </span>
              </a>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <a href="#" className="ghost-btn">
            <span>Open the full journal</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
