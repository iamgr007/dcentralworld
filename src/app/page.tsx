function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a className="nav-brand" href="#">
          dcentral<em>.world</em>
        </a>
        <div className="nav-links">
          <a href="#territories">The Federation</a>
          <a href="#how">How It Fits</a>
          <a href="#principles">Principles</a>
          <a className="nav-cta" href="#territories">
            Explore
          </a>
        </div>
      </div>
    </nav>
  );
}

function Meridians() {
  return (
    <svg className="meridians" viewBox="0 0 560 560" aria-hidden="true">
      <circle cx="280" cy="280" r="260" fill="none" stroke="#1b3a4e" strokeWidth="1.5" />
      <ellipse cx="280" cy="280" rx="170" ry="260" fill="none" stroke="#1b3a4e" strokeWidth="1" />
      <ellipse cx="280" cy="280" rx="80" ry="260" fill="none" stroke="#1b3a4e" strokeWidth="1" strokeDasharray="4 8" />
      <ellipse cx="280" cy="280" rx="260" ry="170" fill="none" stroke="#1b3a4e" strokeWidth="1" />
      <ellipse cx="280" cy="280" rx="260" ry="80" fill="none" stroke="#1b3a4e" strokeWidth="1" strokeDasharray="4 8" />
      <line x1="20" y1="280" x2="540" y2="280" stroke="#1b3a4e" strokeWidth="1" />
      <line x1="280" y1="20" x2="280" y2="540" stroke="#1b3a4e" strokeWidth="1" />
    </svg>
  );
}

function Hero() {
  return (
    <header className="hero">
      <Meridians />
      <div className="wrap">
        <div className="hero-kicker">The dcentral federation</div>
        <h1>
          A civilization, <span className="accent">decentralized</span>.
        </h1>
        <p className="hero-sub">
          Everything a society needs to survive and evolve — energy, music, knowledge, education,
          care, clothing — rebuilt without middlemen, running in harmony, owned by the people who
          use it. dcentral.world is the map. Each territory is a working project.
        </p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#territories">
            Explore the territories
          </a>
          <a className="btn btn-ghost" href="#principles">
            Read the principles
          </a>
        </div>
      </div>
    </header>
  );
}

interface Territory {
  domain: string;
  href: string;
  sector: string;
  title: string;
  desc: string;
  status: "live" | "building" | "concept";
  accent: string;
}

const TERRITORIES: Territory[] = [
  {
    domain: "dcentral.energy",
    href: "https://dcentral.energy",
    sector: "ENERGY",
    title: "Own your power",
    desc: "Solar + battery storage with honest ROI math, second-life packs, and a virtual power plant that pays its owners. BESS calculator live now.",
    status: "live",
    accent: "var(--c-energy)",
  },
  {
    domain: "dcentralmusic.com",
    href: "https://dcentralmusic.com",
    sector: "CULTURE",
    title: "Own your music",
    desc: "A curated marketplace where fans own music as NFTs and artists keep 85–95%. Original human music, uncompressed, in the age of AI sludge.",
    status: "live",
    accent: "var(--c-music)",
  },
  {
    domain: "dcentralmind.com",
    href: "https://dcentralmind.com",
    sector: "KNOWLEDGE",
    title: "Own your information",
    desc: "The chronicle of the decentralized world — the best of web3, dApps, and sovereignty, curated by humans. Newsletter, editorial, job board.",
    status: "live",
    accent: "var(--c-mind)",
  },
  {
    domain: "dcentral.world/edu",
    href: "#territories",
    sector: "EDUCATION",
    title: "Own your learning",
    desc: "Credentials that belong to the learner, not the institution. Peer-to-peer teaching, verifiable skills, education that can't be paywalled retroactively.",
    status: "building",
    accent: "var(--c-edu)",
  },
  {
    domain: "dcentral.world/health",
    href: "#territories",
    sector: "CARE",
    title: "Own your health",
    desc: "Medical records held by the patient, portable across every provider. Community care networks and transparent pricing for a system built on trust.",
    status: "building",
    accent: "var(--c-health)",
  },
  {
    domain: "dcentral.world/wear",
    href: "#territories",
    sector: "CLOTHING",
    title: "Own your wardrobe, twice",
    desc: "A circular economy for clothing: provenance on every garment, resale built in, repair rewarded. Fast fashion, decomposed.",
    status: "building",
    accent: "var(--c-wear)",
  },
];

function Territories() {
  return (
    <section className="section" id="territories">
      <div className="wrap">
        <div className="section-kicker">The territories</div>
        <h2>Six pillars. One map.</h2>
        <p className="section-sub">
          Each project stands on its own — its own domain, its own economics, its own community.
          Together they compound: the energy that powers the servers, the music on them, the minds
          that read about it, the people it clothes, teaches, and heals.
        </p>
        <div className="territories">
          {TERRITORIES.map((t) => (
            <a
              key={t.domain}
              className="territory"
              href={t.href}
              style={{ ["--t-accent" as string]: t.accent }}
            >
              <span className="t-sector">{t.sector}</span>
              <div className="t-domain">{t.domain}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <span className={`t-status ${t.status === "live" ? "live" : ""}`}>
                {t.status === "live" ? "● live" : "◐ building"}
              </span>
            </a>
          ))}
        </div>
        <div className="horizon">
          <span className="h-label">On the horizon</span>
          <span className="h-item">food &amp; local farming networks</span>
          <span className="h-item">community finance</span>
          <span className="h-item">open governance tooling</span>
          <span className="h-item">housing &amp; land records</span>
        </div>
      </div>
    </section>
  );
}

function HowItFits() {
  return (
    <section className="section" id="how">
      <div className="wrap">
        <div className="section-kicker">How it fits together</div>
        <h2>Harmony is the architecture.</h2>
        <p className="section-sub">
          Decentralization isn&apos;t six separate apps. It&apos;s a loop: each territory makes the
          others stronger, and value stays with the people who create it.
        </p>
        <div className="loop">
          <div>
            <div className="l-num mono">01</div>
            <h3>Produce</h3>
            <p>Your rooftop makes power. Your hands make music, writing, clothing, knowledge.</p>
          </div>
          <div>
            <div className="l-num mono">02</div>
            <h3>Own</h3>
            <p>What you produce is yours — provable, portable, and impossible to quietly revoke.</p>
          </div>
          <div>
            <div className="l-num mono">03</div>
            <h3>Trade</h3>
            <p>Peer to peer, with transparent settlement. The middleman&apos;s cut goes back to both sides.</p>
          </div>
          <div>
            <div className="l-num mono">04</div>
            <h3>Compound</h3>
            <p>Earnings from one territory fund the next. The federation grows the way a city does.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="section principles" id="principles">
      <div className="wrap">
        <div className="section-kicker">Principles</div>
        <h2>What every territory swears by.</h2>
        <div className="principles-grid">
          <div className="principle">
            <div className="p-num">I · OWNERSHIP</div>
            <h3>If you can&apos;t export it, you don&apos;t own it.</h3>
            <p>
              Music, medical records, credentials, kilowatt-hours. If it can be revoked by someone
              else, it was never yours.
            </p>
          </div>
          <div className="principle">
            <div className="p-num">II · MIDDLEMEN</div>
            <h3>Intermediaries earn their cut or lose it.</h3>
            <p>
              We don&apos;t hate platforms; we hate tollbooths. Where a middleman adds nothing, the
              protocol replaces him.
            </p>
          </div>
          <div className="principle">
            <div className="p-num">III · NUMBERS</div>
            <h3>Plain numbers, in the open.</h3>
            <p>
              Every calculator, every payout, every royalty split shows its math. If you can&apos;t
              verify it, you shouldn&apos;t have to trust it.
            </p>
          </div>
          <div className="principle">
            <div className="p-num">IV · HARMONY</div>
            <h3>Territories cooperate, never capture.</h3>
            <p>
              No project in the federation may become the thing it replaced. Each one must be
              leavable — data, money, and dignity intact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <div className="footer-brand">
            dcentral<em>.world</em>
          </div>
          <p>
            The umbrella of the dcentral federation. A civilization&apos;s worth of tools, owned by
            the people who use them.
          </p>
        </div>
        <div className="footer-col">
          <h4>Live territories</h4>
          <a href="https://dcentral.energy">dcentral.energy</a>
          <a href="https://dcentralmusic.com">dcentralmusic.com</a>
          <a href="https://dcentralmind.com">dcentralmind.com</a>
        </div>
        <div className="footer-col">
          <h4>Building</h4>
          <a href="#territories">education</a>
          <a href="#territories">healthcare</a>
          <a href="#territories">circular clothing</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} dcentral.world</span>
        <span>one map · many territories · no tollbooths</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Territories />
        <HowItFits />
        <Principles />
      </main>
      <Footer />
    </>
  );
}
