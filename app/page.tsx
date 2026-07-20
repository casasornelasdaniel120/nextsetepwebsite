import Image from "next/image";
import { proofPoints, servicePillars, workItems, whyCards, packages, contact } from "@/lib/content";

const wrap: React.CSSProperties = { maxWidth: 1140, margin: "0 auto", padding: "88px 24px 96px" };
const kicker: React.CSSProperties = { margin: "0 0 14px", fontWeight: 700, fontSize: 13, lineHeight: 1, letterSpacing: "0.14em", textTransform: "uppercase", color: "#2e7d95" };
const h2: React.CSSProperties = { margin: "0 0 18px", fontWeight: 800, fontSize: "clamp(28px,3.6vw,42px)", lineHeight: 1.15, color: "#12222e", letterSpacing: "-0.01em" };

export default function Home() {
  return (
    <main>
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.94)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(18,34,46,0.08)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center" }}>
            <Image src="/images/logo.png" alt="Next Step Consulting" width={200} height={72} style={{ height: 72, width: "auto", margin: "-16px 0", objectFit: "contain" }} priority />
          </a>
          <nav className="font-head" style={{ display: "flex", alignItems: "center", gap: 28, fontWeight: 600, fontSize: 14 }}>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#why">Why us</a>
            <a className="nav-link" href="#packages">Packages</a>
            <a className="btn-primary" href="#contact" style={{ padding: "11px 22px", borderRadius: 6 }}>Book a call</a>
          </nav>
        </div>
      </header>

      <section id="top" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(160deg,#0e3247 0%,#16455f 55%,#1d5a74 100%)", color: "#fff" }}>
        <Image src="/images/logo-mark.png" alt="" width={640} height={640} style={{ position: "absolute", right: -140, bottom: -160, width: 640, height: "auto", opacity: 0.14, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "104px 24px 112px", position: "relative" }}>
          <p className="font-head" style={{ ...kicker, color: "#7cc5bd" }}>Zoho · Custom software · Automation</p>
          <h1 className="font-head" style={{ margin: "0 0 24px", fontWeight: 800, fontSize: "clamp(38px,5.4vw,62px)", lineHeight: 1.08, letterSpacing: "-0.02em", maxWidth: 760, textWrap: "pretty" }}>
            Stop duct-taping your business systems together.
          </h1>
          <p style={{ margin: "0 0 40px", fontSize: 19, lineHeight: 1.6, maxWidth: 600, color: "rgba(255,255,255,0.85)", textWrap: "pretty" }}>
            We implement Zoho, build custom web and mobile software, and wire your whole stack into one connected operation — one team, one point of contact, your time zone.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <a className="btn-accent font-head" href="#contact" style={{ fontWeight: 700, fontSize: 16, padding: "16px 32px", borderRadius: 6 }}>Book a free call</a>
            <a className="font-head" href="#services" style={{ color: "#fff", fontWeight: 600, fontSize: 16, padding: "16px 8px", borderBottom: "2px solid rgba(255,255,255,0.35)" }}>See what we do →</a>
          </div>
        </div>
      </section>

      <section style={{ borderBottom: "1px solid rgba(18,34,46,0.08)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "36px 24px", display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", alignItems: "center" }}>
          {proofPoints.map((pt) => (
            <div key={pt.label} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span className="font-head" style={{ fontWeight: 800, fontSize: 26, color: "#16455f" }}>{pt.stat}</span>
              <span style={{ fontSize: 14, color: "#4a5c68" }}>{pt.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" style={{ background: "#f4f7f8" }}>
        <div style={wrap}>
          <p className="font-head" style={kicker}>Services</p>
          <h2 className="font-head" style={h2}>Two capabilities. One connected stack.</h2>
          <p style={{ margin: "0 0 52px", fontSize: 17, lineHeight: 1.6, color: "#4a5c68", maxWidth: 640, textWrap: "pretty" }}>
            Most consultancies do one or the other. We do both — so your CRM, payroll, POS, and custom tools actually talk to each other.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 28 }}>
            {servicePillars.map((pillar) => (
              <div key={pillar.title} style={{ background: "#fff", border: "1px solid rgba(18,34,46,0.08)", borderRadius: 10, padding: "36px 34px", boxShadow: "0 2px 10px rgba(14,50,71,0.05)" }}>
                <h3 className="font-head" style={{ margin: "0 0 8px", fontWeight: 700, fontSize: 22, color: "#16455f" }}>{pillar.title}</h3>
                <p style={{ margin: "0 0 26px", fontSize: 15, lineHeight: 1.55, color: "#4a5c68" }}>{pillar.tagline}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {pillar.items.map((it) => (
                    <div key={it.name} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ flex: "none", marginTop: 7, width: 8, height: 8, borderRadius: 2, background: "#5db3ab" }} />
                      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#12222e" }}>
                        <strong style={{ fontWeight: 600 }}>{it.name}</strong> — {it.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" style={{ background: "#fff", borderBottom: "1px solid rgba(18,34,46,0.08)" }}>
        <div style={wrap}>
          <p className="font-head" style={kicker}>Zoho expertise</p>
          <h2 className="font-head" style={h2}>Everything we do with Zoho.</h2>
          <p style={{ margin: "0 0 52px", fontSize: 17, lineHeight: 1.6, color: "#4a5c68", maxWidth: 640, textWrap: "pretty" }}>
            From full-suite deployments to custom widgets and marketplace extensions — this is what we deliver inside the Zoho ecosystem.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 28 }}>
            {workItems.map((w) => (
              <div key={w.tag} style={{ background: "#fff", border: "1px solid rgba(18,34,46,0.1)", borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 10px rgba(14,50,71,0.05)" }}>
                <div style={{ height: 220, background: "#eef3f5", position: "relative" }}>
                  <Image src={w.img} alt={w.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div style={{ padding: "24px 26px 28px" }}>
                  <p className="font-head" style={{ margin: "0 0 8px", fontWeight: 700, fontSize: 12, lineHeight: 1, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5db3ab" }}>{w.tag}</p>
                  <h3 className="font-head" style={{ margin: "0 0 10px", fontWeight: 700, fontSize: 18, color: "#16455f" }}>{w.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#4a5c68", textWrap: "pretty" }}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why">
        <div style={wrap}>
          <p className="font-head" style={kicker}>Why Next Step</p>
          <h2 className="font-head" style={{ ...h2, margin: "0 0 52px", maxWidth: 700 }}>Built for small teams that can&apos;t afford five vendors.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 28 }}>
            {whyCards.map((card) => (
              <div key={card.title} style={{ borderTop: "3px solid #5db3ab", padding: "26px 4px 0" }}>
                <h3 className="font-head" style={{ margin: "0 0 12px", fontWeight: 700, fontSize: 18, color: "#16455f" }}>{card.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "#4a5c68", textWrap: "pretty" }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#0e3247", color: "#fff" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "72px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "center" }}>
          <div>
            <p className="font-head" style={{ ...kicker, color: "#7cc5bd" }}>About us</p>
            <h2 className="font-head" style={{ margin: "0 0 18px", fontWeight: 800, fontSize: "clamp(26px,3vw,36px)", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
              A bilingual team based in Mexico, working on your clock.
            </h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.82)", textWrap: "pretty" }}>
              We&apos;ve shipped solutions for companies across Panama, Mexico, and the United States — in industries as different as food service, architecture, manufacturing, and ERP. That range is the point: we adapt technology to how your business actually runs, instead of forcing every client into the same mold. English or Spanish, same time zone, no intermediaries.
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Image src="/images/logo-full.png" alt="Next Step Consulting logo" width={300} height={300} style={{ width: "min(300px,80%)", height: "auto", filter: "drop-shadow(0 8px 30px rgba(0,0,0,0.35)) brightness(0) invert(1)", opacity: 0.95 }} />
          </div>
        </div>
      </section>

      <section id="founder">
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 56, alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Image src="/images/daniel.jpeg" alt="Daniel Casas" width={360} height={360} style={{ width: "min(360px,100%)", height: "auto", aspectRatio: "1", objectFit: "cover", borderRadius: 10, boxShadow: "0 12px 40px rgba(14,50,71,0.18)" }} />
          </div>
          <div>
            <p className="font-head" style={kicker}>Who&apos;s behind Next Step</p>
            <h2 className="font-head" style={{ ...h2, margin: "0 0 6px", fontSize: "clamp(26px,3.4vw,38px)" }}>Daniel Casas</h2>
            <p className="font-head" style={{ margin: "0 0 20px", fontWeight: 600, fontSize: 16, color: "#2e7d95" }}>Software developer &amp; founder</p>
            <p style={{ margin: "0 0 16px", fontSize: 16, lineHeight: 1.7, color: "#4a5c68", textWrap: "pretty" }}>
              I&apos;m a software developer who&apos;s spent years building and connecting business systems — from Zoho implementations to custom web and mobile applications with Next.js and Supabase.
            </p>
            <p style={{ margin: "0 0 28px", fontSize: 16, lineHeight: 1.7, color: "#4a5c68", textWrap: "pretty" }}>
              At Next Step I lead every engagement personally, backed by a bilingual team of specialists. You get direct access to the people doing the work — clear communication, full context, and accountability from start to finish.
            </p>
            <a className="btn-primary font-head" href="#contact" style={{ display: "inline-block", fontWeight: 700, fontSize: 15, padding: "14px 28px", borderRadius: 6 }}>Talk to Daniel</a>
          </div>
        </div>
      </section>

      <section id="packages" style={{ background: "#f4f7f8" }}>
        <div style={wrap}>
          <p className="font-head" style={kicker}>Packages</p>
          <h2 className="font-head" style={h2}>Pick how you want to work with us.</h2>
          <p style={{ margin: "0 0 52px", fontSize: 17, lineHeight: 1.6, color: "#4a5c68", maxWidth: 620 }}>
            Every engagement starts with a free scoping call. No lock-in, no surprise invoices.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 28, alignItems: "stretch" }}>
            {packages.map((pkg) => (
              <div key={pkg.name} style={{ display: "flex", flexDirection: "column", background: "#fff", border: "1px solid rgba(18,34,46,0.1)", borderRadius: 10, padding: "34px 32px", boxShadow: "0 2px 10px rgba(14,50,71,0.05)" }}>
                {pkg.featured && (
                  <span className="font-head" style={{ alignSelf: "flex-start", background: "#5db3ab", color: "#0e3247", fontWeight: 700, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 10px", borderRadius: 4, marginBottom: 14 }}>Most popular</span>
                )}
                <h3 className="font-head" style={{ margin: "0 0 6px", fontWeight: 700, fontSize: 20, color: "#16455f" }}>{pkg.name}</h3>
                <p className="font-head" style={{ margin: "0 0 6px", fontWeight: 800, fontSize: 24, color: "#12222e" }}>{pkg.price}</p>
                <p style={{ margin: "0 0 22px", fontSize: 14, lineHeight: 1.55, color: "#4a5c68" }}>{pkg.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 28 }}>
                  {pkg.features.map((f) => (
                    <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ flex: "none", color: "#2e7d95", fontWeight: 700, lineHeight: 1.5 }}>✓</span>
                      <span style={{ fontSize: 14.5, lineHeight: 1.5, color: "#12222e" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a className="btn-outline font-head" href="#contact" style={{ marginTop: "auto", textAlign: "center", fontWeight: 700, fontSize: 15, padding: "13px 20px", borderRadius: 6 }}>Get a quote</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={{ background: "linear-gradient(160deg,#16455f 0%,#2e7d95 100%)", color: "#fff" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "96px 24px", textAlign: "center" }}>
          <h2 className="font-head" style={{ margin: "0 0 18px", fontWeight: 800, fontSize: "clamp(30px,4vw,46px)", lineHeight: 1.12, letterSpacing: "-0.02em" }}>Ready to take the next step?</h2>
          <p style={{ margin: "0 auto 40px", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,0.85)", maxWidth: 520, textWrap: "pretty" }}>
            Book a free 30-minute call. We&apos;ll map your current stack and tell you exactly what we&apos;d fix first — no strings attached.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            <a className="btn-white font-head" href={contact.bookingUrl} style={{ fontWeight: 700, fontSize: 16, padding: "17px 36px", borderRadius: 6 }}>Book a free call</a>
            <a className="font-head" href={"mailto:" + contact.email} style={{ color: "#fff", fontWeight: 600, fontSize: 16, borderBottom: "2px solid rgba(255,255,255,0.4)", paddingBottom: 3 }}>{contact.email}</a>
          </div>
        </div>
      </section>

      <footer style={{ background: "#0e3247", color: "rgba(255,255,255,0.65)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "34px 24px", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Image src="/images/logo-mark.png" alt="" width={30} height={30} style={{ height: 30, width: "auto" }} />
            <span className="font-head" style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>Next Step Consulting</span>
          </div>
          <span style={{ fontSize: 13 }}>© 2026 Next Step Consulting · Mexico → USA · English &amp; Español</span>
        </div>
      </footer>
    </main>
  );
}
