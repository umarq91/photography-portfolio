export default function Philosophy() {
  const lines = [
    <>
      Photography isn&apos;t documentation —<br />
      it&apos;s the <span className="font-serif-italic">memory</span> that
      survives
      <br /> long after the day ends.
    </>,
    <>
      Every frame is a quiet negotiation<br />
      between <span className="font-serif-italic">light</span>, instinct, and
      <br />
      a life unfolding in real time.
    </>,
    <>
      Held still.
      <br />
      <span className="font-serif-italic">Forever</span>.
    </>,
  ];

  return (
    <section className="section theme-light py-20 md:py-40">
      <div className="container flex flex-col items-center gap-16 md:gap-32">
        {lines.map((line, i) => (
          <div key={i} className="relative reveal">
            <span
              className="rect-icon rect-tl"
              style={{ width: "10px", height: "10px" }}
            />
            <span
              className="rect-icon rect-tr"
              style={{ width: "10px", height: "10px" }}
            />
            {i === lines.length - 1 && (
              <>
                <span
                  className="rect-icon rect-bl"
                  style={{ width: "10px", height: "10px" }}
                />
                <span
                  className="rect-icon rect-br"
                  style={{ width: "10px", height: "10px" }}
                />
              </>
            )}
            <h2 className="heading-xl text-center max-w-[16ch] md:max-w-[20ch] px-4 md:px-0">
              {line}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}
