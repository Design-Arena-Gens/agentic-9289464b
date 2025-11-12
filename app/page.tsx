import Link from "next/link";

const highlights = [
  {
    icon: "👋",
    title: "A Friendly Hello",
    description:
      "Step into a calm, crafted space designed to greet you with warmth and intention."
  },
  {
    icon: "⚡",
    title: "Quick Connection",
    description:
      "Reach out instantly or explore more — the calls to action are clear and ready."
  },
  {
    icon: "🎨",
    title: "Polished Experience",
    description:
      "Enjoy a refined interface built with modern web tech, responsive on any device."
  },
  {
    icon: "🚀",
    title: "Built to Launch",
    description:
      "Share this landing page right away on Vercel or plug it into your existing flow."
  }
];

export default function Home() {
  return (
    <main>
      <div className="container">
        <header className="header">
          <span className="badge">Welcome aboard</span>
          <h1 className="title">Hi there, we&apos;re glad you&apos;re here.</h1>
          <p className="subtitle">
            A minimal, elegant landing screen to make introductions effortless.
            Customize the call to action, plug in your product story, and you&apos;re
            ready to share.
          </p>
          <div className="ctaGroup">
            <Link href="mailto:hello@example.com" className="ctaPrimary">
              Say hello back
            </Link>
            <Link href="#learn-more" className="ctaSecondary">
              Learn more
            </Link>
          </div>
        </header>
        <section id="learn-more" className="grid" aria-label="Highlights">
          {highlights.map((item) => (
            <article key={item.title} className="card">
              <span className="cardIcon" aria-hidden>
                {item.icon}
              </span>
              <h2 className="cardTitle">{item.title}</h2>
              <p className="cardDescription">{item.description}</p>
            </article>
          ))}
        </section>
        <footer className="footer">
          Crafted with care &mdash; feel free to adapt and extend this layout for your
          next greeting.
        </footer>
      </div>
    </main>
  );
}
