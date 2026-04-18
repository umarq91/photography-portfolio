"use client";

type Work = {
  title: string;
  category: string;
  img: string;
  span?: 1 | 2;
  ratio?: string;
};

const works: Work[] = [
  {
    title: "Zara & Hamza",
    category: "Outdoor Wedding · Hunza",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Maryam Studio",
    category: "Editorial Portrait",
    img: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "The Khan Nikah",
    category: "Indoor Wedding · Lahore",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80",
    span: 2,
    ratio: "16/11",
  },
  {
    title: "Amber & Ali Film",
    category: "Cinematic · Multi-day",
    img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=80",
    span: 2,
    ratio: "16/11",
  },
  {
    title: "Noor — Bridal",
    category: "Studio Portrait",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Sunset Baraat",
    category: "Outdoor · Karachi",
    img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Works() {
  return (
    <section id="works" className="section theme-light py-20 md:py-32">
      <div className="container flex flex-col gap-12 md:gap-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex items-center gap-4 para-m opacity-70">
            <span className="font-serif-italic opacity-80">The work</span>
            <span>—</span>
            <span>Anas Ali</span>
          </div>

          <div className="flex items-center gap-8 para-m">
            <div className="inline-flex items-center gap-2">
              <span className="triangle" />
              <span>Works</span>
            </div>
            <div className="inline-flex items-center gap-2 opacity-80">
              <span className="triangle rotate-180" />
              <span>2018 — Now</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div />
          <h3 className="heading-m md:heading-l para-l reveal">
            <span className="eyebrow-inline">Settling</span> is easy —<br />
            the work here isn&apos;t built for that.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {works.map((w, i) => {
            const featured = w.span === 2;
            return (
              <a
                href="#"
                key={i}
                className={`group flex flex-col gap-5 ${
                  featured ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className="relative overflow-hidden rounded-[2px]"
                  data-parallax="0.06"
                  style={{
                    aspectRatio: w.ratio || "16/22",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={w.img}
                    alt={w.title}
                    className="parallax-img reveal-img"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(10,8,7,0) 40%, rgba(10,8,7,0.4))",
                    }}
                  />
                  <div className="absolute left-4 top-4 para-xs text-text-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    0{i + 1} / 0{works.length}
                  </div>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h4 className="para-l">{w.title}</h4>
                  <p className="para-l opacity-65">{w.category}</p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="flex justify-center pt-4">
          <a href="#" className="ghost-btn">
            <span>View the full archive</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
