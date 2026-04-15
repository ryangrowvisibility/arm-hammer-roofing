import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div id="top" style={{ backgroundColor: "oklch(0.99 0.003 240)", minHeight: "100dvh" }}>
      <Nav />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-16"
        style={{
          minHeight: "100dvh",
          backgroundColor: "oklch(0.99 0.003 240)",
        }}
        aria-label="Hero"
      >
        {/* Large decorative "A+" background */}
        <div
          className="absolute select-none pointer-events-none"
          style={{
            fontFamily: "'Red Hat Display', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(220px, 42vw, 500px)",
            color: "oklch(0.38 0.18 250 / 0.05)",
            lineHeight: 1,
            top: "50%",
            right: "-0.08em",
            transform: "translateY(-50%)",
            letterSpacing: "-0.04em",
          }}
          aria-hidden="true"
        >
          A+
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center"
          style={{ minHeight: "calc(100dvh - 64px)", paddingTop: "3rem", paddingBottom: "3rem" }}
        >
          <div className="max-w-3xl">
            {/* Credential badge */}
            <div className="flex flex-wrap items-center gap-3 mb-8 animate-fade-up">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: "oklch(0.68 0.14 82 / 0.15)",
                  color: "oklch(0.50 0.14 75)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
              >
                <ShieldCheckIcon size={13} />
                BBB A+ Rated
              </span>
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: "oklch(0.38 0.18 250 / 0.08)",
                  color: "oklch(0.38 0.18 250)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
              >
                Licensed Contractor
              </span>
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: "oklch(0.90 0.008 240)",
                  color: "oklch(0.45 0.04 245)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
              >
                Since 2011
              </span>
            </div>

            <h1
              className="animate-fade-up delay-100"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.6rem, 8vw, 5.8rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: "oklch(0.14 0.05 245)",
              }}
            >
              Tulare County&apos;s
              <br />
              <span style={{ color: "oklch(0.38 0.18 250)" }}>
                Best Price.
              </span>
              <br />
              Best Service.
            </h1>

            <p
              className="mt-6 text-lg leading-relaxed max-w-xl animate-fade-up delay-200"
              style={{
                color: "oklch(0.50 0.04 245)",
                fontFamily: "'Red Hat Text', sans-serif",
              }}
            >
              Arm &amp; Hammer Roofing has protected homes and businesses across
              Visalia and Tulare County since 2011. Owner Ivan Abarca brings
              fair pricing, quality materials, and a BBB A+ reputation to every
              roofing and painting project.
            </p>

            {/* Stat row */}
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 animate-fade-up delay-300">
              {[
                { value: "5.0★", label: "Google Rating" },
                { value: "15 yrs", label: "In Business" },
                { value: "Free", label: "Estimates" },
                { value: "Mon–Sat", label: "7 AM–7 PM" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div
                    style={{
                      fontFamily: "'Red Hat Display', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.5rem",
                      color: "oklch(0.38 0.18 250)",
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </div>
                  <div
                    className="mt-1 text-xs font-semibold uppercase tracking-wide"
                    style={{
                      color: "oklch(0.60 0.04 245)",
                      fontFamily: "'Red Hat Text', sans-serif",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up delay-400">
              <a
                href="tel:+15596671634"
                className="btn-press inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white"
                style={{
                  backgroundColor: "oklch(0.38 0.18 250)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
                aria-label="Call Arm & Hammer Roofing"
              >
                <PhoneIcon />
                Call (559) 667-1634
              </a>
              <a
                href="#contact"
                className="btn-press inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold"
                style={{
                  border: "2px solid oklch(0.38 0.18 250 / 0.25)",
                  color: "oklch(0.38 0.18 250)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
              >
                Free Estimate
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider wave */}
        <div
          className="absolute bottom-0 left-0 right-0 h-12"
          style={{
            background: "linear-gradient(to bottom, transparent, oklch(0.96 0.006 240))",
          }}
          aria-hidden="true"
        />
      </section>

      {/* ── CREDENTIALS BAR ── */}
      <section
        className="py-12"
        style={{
          backgroundColor: "oklch(0.96 0.006 240)",
          borderTop: "1px solid oklch(0.90 0.008 240)",
          borderBottom: "1px solid oklch(0.90 0.008 240)",
        }}
        aria-label="Credentials"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              {
                icon: <ShieldCheckIcon size={24} />,
                title: "BBB A+ Rated",
                sub: "Since January 2011",
              },
              {
                icon: <CertIcon />,
                title: "Licensed Contractor",
                sub: "Roofing & Painting",
              },
              {
                icon: <StarFilledIcon />,
                title: "5.0 Star Google",
                sub: "Perfect rating",
              },
              {
                icon: <CheckIcon />,
                title: "Free Estimates",
                sub: "No obligation",
              },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex items-start gap-3">
                <div
                  className="mt-0.5 flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.38 0.18 250 / 0.10)" }}
                >
                  <span style={{ color: "oklch(0.38 0.18 250)" }}>{icon}</span>
                </div>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{
                      color: "oklch(0.14 0.05 245)",
                      fontFamily: "'Red Hat Display', sans-serif",
                    }}
                  >
                    {title}
                  </div>
                  <div
                    className="text-xs mt-0.5"
                    style={{
                      color: "oklch(0.55 0.04 245)",
                      fontFamily: "'Red Hat Text', sans-serif",
                    }}
                  >
                    {sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "oklch(0.99 0.003 240)" }}
        aria-label="Services"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "oklch(0.68 0.14 82)", fontFamily: "'Red Hat Text', sans-serif" }}
            >
              What We Do
            </span>
            <h2
              className="mt-2 text-4xl lg:text-5xl font-900 leading-tight"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 900,
                color: "oklch(0.14 0.05 245)",
              }}
            >
              One Company.
              <br />
              Two Trades.
            </h2>
            <p
              className="mt-4 text-base max-w-xl"
              style={{ color: "oklch(0.50 0.04 245)", fontFamily: "'Red Hat Text', sans-serif" }}
            >
              Roofing and painting handled by the same trusted crew. Fewer
              contractors, cleaner results, and better value for your home or
              business.
            </p>
          </ScrollReveal>

          {/* Roofing */}
          <div className="mt-16 grid lg:grid-cols-2 gap-10 items-start">
            <ScrollReveal>
              <div
                className="p-1 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, oklch(0.38 0.18 250 / 0.15), oklch(0.90 0.008 240))",
                }}
              >
                <div
                  className="p-8 rounded-xl"
                  style={{ backgroundColor: "oklch(0.99 0.003 240)" }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "oklch(0.38 0.18 250)" }}
                    >
                      <RoofIcon white />
                    </div>
                    <h3
                      className="text-2xl font-800"
                      style={{
                        fontFamily: "'Red Hat Display', sans-serif",
                        fontWeight: 800,
                        color: "oklch(0.14 0.05 245)",
                      }}
                    >
                      Roofing Services
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      ["New Roof Installation", "Residential and commercial roofs installed using quality materials and proven workmanship."],
                      ["Roof Repair", "From minor leaks to major structural work, we fix it fast and right."],
                      ["Commercial Roofing", "Flat and pitched commercial roofs for businesses throughout Tulare County."],
                      ["Roofing Inspection", "Thorough assessments to catch problems before they become costly repairs."],
                    ].map(([title, desc]) => (
                      <li key={title} className="flex gap-3">
                        <div
                          className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "oklch(0.38 0.18 250)" }}
                          aria-hidden="true"
                        />
                        <div>
                          <span
                            className="text-sm font-semibold"
                            style={{
                              color: "oklch(0.14 0.05 245)",
                              fontFamily: "'Red Hat Text', sans-serif",
                            }}
                          >
                            {title}
                          </span>
                          <span
                            className="text-sm"
                            style={{
                              color: "oklch(0.50 0.04 245)",
                              fontFamily: "'Red Hat Text', sans-serif",
                            }}
                          >
                            {" — "}
                            {desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            {/* Painting */}
            <ScrollReveal delayClass="reveal-delay-2">
              <div
                className="p-1 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, oklch(0.68 0.14 82 / 0.20), oklch(0.90 0.008 240))",
                }}
              >
                <div
                  className="p-8 rounded-xl"
                  style={{ backgroundColor: "oklch(0.99 0.003 240)" }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "oklch(0.68 0.14 82)" }}
                    >
                      <PaintIcon />
                    </div>
                    <h3
                      className="text-2xl font-800"
                      style={{
                        fontFamily: "'Red Hat Display', sans-serif",
                        fontWeight: 800,
                        color: "oklch(0.14 0.05 245)",
                      }}
                    >
                      Painting Services
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      ["Interior Painting", "Clean, careful interior painting for homes and businesses across Tulare County."],
                      ["Exterior Painting", "Long-lasting exterior coats that protect against the Valley sun and weather."],
                      ["Commercial Painting", "Full exterior package for businesses — pair with roofing for a complete refresh."],
                      ["Surface Prep", "Proper prep work that makes every paint job look better and last longer."],
                    ].map(([title, desc]) => (
                      <li key={title} className="flex gap-3">
                        <div
                          className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "oklch(0.68 0.14 82)" }}
                          aria-hidden="true"
                        />
                        <div>
                          <span
                            className="text-sm font-semibold"
                            style={{
                              color: "oklch(0.14 0.05 245)",
                              fontFamily: "'Red Hat Text', sans-serif",
                            }}
                          >
                            {title}
                          </span>
                          <span
                            className="text-sm"
                            style={{
                              color: "oklch(0.50 0.04 245)",
                              fontFamily: "'Red Hat Text', sans-serif",
                            }}
                          >
                            {" — "}
                            {desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "oklch(0.38 0.18 250)" }}
        aria-label="About"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal>
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "oklch(0.78 0.10 240)", fontFamily: "'Red Hat Text', sans-serif" }}
            >
              About the Business
            </span>
            <h2
              className="mt-3 text-4xl lg:text-5xl font-900 leading-tight"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 900,
                color: "oklch(0.99 0.003 240)",
              }}
            >
              15 Years of Standing
              <br />
              Behind Our Work
            </h2>
            <p
              className="mt-6 text-base leading-relaxed"
              style={{
                color: "oklch(0.82 0.06 240)",
                fontFamily: "'Red Hat Text', sans-serif",
              }}
            >
              Ivan Abarca started Arm &amp; Hammer Roofing in January 2011 as a
              sole proprietorship, and has built the business on one principle:
              deliver the best prices alongside the best customer service.
              Customers keep coming back — and recommending the crew — because
              that promise holds.
            </p>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{
                color: "oklch(0.82 0.06 240)",
                fontFamily: "'Red Hat Text', sans-serif",
              }}
            >
              Manager Miriam Lopez and the team serve Visalia and Tulare County
              for both roofing and painting — offering a full exterior package
              from a single trusted contractor. BBB A+ rated, licensed, and
              available Monday through Saturday.
            </p>
          </ScrollReveal>

          <ScrollReveal delayClass="reveal-delay-2">
            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  icon: <ShieldCheckIcon size={28} color="oklch(0.68 0.14 82)" />,
                  value: "BBB A+",
                  label: "Rated Since 2011",
                },
                {
                  icon: <StarFilledIcon size={28} />,
                  value: "5.0★",
                  label: "Google Rating",
                },
                {
                  icon: <CalendarIcon />,
                  value: "Since 2011",
                  label: "15 Years in Business",
                },
                {
                  icon: <UsersIcon />,
                  value: "Both Trades",
                  label: "Roofing + Painting",
                },
              ].map(({ icon, value, label }) => (
                <div
                  key={label}
                  className="p-6 rounded-2xl"
                  style={{ backgroundColor: "oklch(0.99 0.003 240 / 0.10)" }}
                >
                  <div className="mb-3">{icon}</div>
                  <div
                    className="text-2xl font-800"
                    style={{
                      fontFamily: "'Red Hat Display', sans-serif",
                      fontWeight: 800,
                      color: "oklch(0.99 0.003 240)",
                    }}
                  >
                    {value}
                  </div>
                  <div
                    className="mt-1 text-xs font-semibold"
                    style={{
                      color: "oklch(0.78 0.08 240)",
                      fontFamily: "'Red Hat Text', sans-serif",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        id="reviews"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "oklch(0.99 0.003 240)" }}
        aria-label="Customer reviews"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <h2
              className="text-4xl lg:text-5xl font-900 leading-tight"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 900,
                color: "oklch(0.14 0.05 245)",
              }}
            >
              Why Customers Choose Us
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Best prices and best customer service — period. I wouldn't hesitate to hire Arm & Hammer Roofing again for any budget. Highly recommended.",
                context: "Roofing Work — Visalia",
                delay: "reveal-delay-1",
              },
              {
                quote:
                  "I've been a customer for years and keep coming back. The team is professional, reliable, and the quality of work is consistent every single time.",
                context: "Long-term Client — Tulare County",
                delay: "reveal-delay-2",
              },
              {
                quote:
                  "Got both roofing and painting done at the same time. Having one company handle both saved us time and money. The crew was respectful and cleaned up completely.",
                context: "Roofing & Painting — Visalia",
                delay: "reveal-delay-3",
              },
            ].map(({ quote, context, delay }) => (
              <ScrollReveal key={context} delayClass={delay}>
                <figure
                  className="h-full flex flex-col p-8 rounded-2xl"
                  style={{
                    backgroundColor: "oklch(0.96 0.006 240)",
                    border: "1px solid oklch(0.90 0.008 240)",
                  }}
                >
                  <div className="flex gap-1 mb-5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarFilledIcon key={i} size={16} />
                    ))}
                  </div>
                  <blockquote
                    className="flex-1 text-sm leading-relaxed"
                    style={{
                      color: "oklch(0.32 0.05 245)",
                      fontFamily: "'Red Hat Text', sans-serif",
                    }}
                  >
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                  <figcaption
                    className="mt-5 text-xs font-bold uppercase tracking-wider"
                    style={{
                      color: "oklch(0.38 0.18 250)",
                      fontFamily: "'Red Hat Text', sans-serif",
                    }}
                  >
                    {context}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "oklch(0.96 0.006 240)" }}
        aria-label="Contact"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <ScrollReveal>
            <h2
              className="text-4xl lg:text-5xl font-900 leading-tight"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 900,
                color: "oklch(0.14 0.05 245)",
              }}
            >
              Get Your
              <br />
              Free Estimate
            </h2>
            <p
              className="mt-4 text-base"
              style={{ color: "oklch(0.50 0.04 245)", fontFamily: "'Red Hat Text', sans-serif" }}
            >
              Call Ivan directly or reach us through the details below. We
              answer Monday through Saturday, 7 AM to 7 PM.
            </p>

            <div className="mt-10 space-y-5">
              <ContactRow icon={<PhoneIcon />} label="Phone" href="tel:+15596671634">
                (559) 667-1634
              </ContactRow>
              <ContactRow icon={<MapPinIcon />} label="Address">
                1525 S Mooney Blvd STE H, Visalia, CA 93277
              </ContactRow>
              <ContactRow icon={<ClockIcon />} label="Hours">
                Mon – Sat · 7:00 AM – 7:00 PM
              </ContactRow>
              <ContactRow icon={<MapIcon />} label="Service Area">
                Visalia &amp; Tulare County, CA
              </ContactRow>
              <ContactRow icon={<ShieldCheckIcon size={18} />} label="BBB Rating">
                A+ Rated · Licensed Contractor
              </ContactRow>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+15596671634"
                className="btn-press inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white"
                style={{
                  backgroundColor: "oklch(0.38 0.18 250)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
                aria-label="Call Arm & Hammer Roofing for a free estimate"
              >
                <PhoneIcon />
                Call for Free Estimate
              </a>
              <a
                href="https://www.yelp.com/biz/arm-hammer-roofing-visalia"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold"
                style={{
                  border: "2px solid oklch(0.90 0.008 240)",
                  color: "oklch(0.38 0.18 250)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
                aria-label="View Arm & Hammer Roofing on Yelp"
              >
                <YelpIcon />
                View on Yelp
              </a>
            </div>
          </ScrollReveal>

          {/* Map embed */}
          <ScrollReveal delayClass="reveal-delay-2">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/3", border: "1px solid oklch(0.90 0.008 240)" }}
            >
              <iframe
                title="Arm & Hammer Roofing location map"
                src="https://maps.google.com/maps?q=1525+S+Mooney+Blvd+Visalia+CA+93277&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 w-full h-full"
                style={{ border: "none" }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-10"
        style={{
          backgroundColor: "oklch(0.14 0.05 245)",
          borderTop: "1px solid oklch(0.22 0.05 245)",
        }}
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div
            style={{
              fontFamily: "'Red Hat Display', sans-serif",
              fontWeight: 800,
              fontSize: "1rem",
              color: "oklch(0.99 0.003 240)",
            }}
          >
            Arm &amp;{" "}
            <span style={{ color: "oklch(0.68 0.14 82)" }}>Hammer</span>{" "}
            Roofing
          </div>
          <p
            className="text-xs text-center"
            style={{ color: "oklch(0.50 0.04 245)", fontFamily: "'Red Hat Text', sans-serif" }}
          >
            © {new Date().getFullYear()} Arm &amp; Hammer Roofing · Visalia, CA ·{" "}
            <a
              href="tel:+15596671634"
              className="hover:text-white transition-colors duration-150"
              style={{ color: "oklch(0.60 0.04 245)" }}
            >
              (559) 667-1634
            </a>{" "}
            · BBB A+ Rated
          </p>
          <a
            href="https://www.yelp.com/biz/arm-hammer-roofing-visalia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on Yelp"
            style={{ color: "oklch(0.50 0.04 245)" }}
            className="hover:text-white transition-colors duration-150"
          >
            <YelpIcon />
          </a>
        </div>
      </footer>
    </div>
  );
}

/* Contact row helper */
function ContactRow({
  icon,
  label,
  href,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  const inner = (
    <div className="flex items-start gap-4">
      <div
        className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: "oklch(0.38 0.18 250 / 0.10)" }}
      >
        <span style={{ color: "oklch(0.38 0.18 250)" }}>{icon}</span>
      </div>
      <div>
        <div
          className="text-xs font-bold uppercase tracking-wider mb-0.5"
          style={{ color: "oklch(0.68 0.14 82)", fontFamily: "'Red Hat Text', sans-serif" }}
        >
          {label}
        </div>
        <div
          className="text-sm font-medium"
          style={{ color: "oklch(0.25 0.05 245)", fontFamily: "'Red Hat Text', sans-serif" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity duration-150">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

/* ── Icons ── */
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.1 2.18 2 2 0 012.06 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ShieldCheckIcon({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function CertIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function StarFilledIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="oklch(0.72 0.18 82)" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function RoofIcon({ white = false }: { white?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={white ? "white" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function PaintIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2z" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="oklch(0.78 0.10 240)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="oklch(0.78 0.10 240)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function YelpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.16 12.6l-4.3 1.42c-.77.25-1.46-.5-1.12-1.24l2.06-4.06a1.17 1.17 0 011.92-.2l2.24 2.65c.53.63.24 1.6-.8 1.43zM9.75 9.38L7.69 5.32a1.17 1.17 0 011.92.2l2.06 4.06c.34.74-.35 1.49-1.12 1.24L6.27 9.4c-1.04.17-1.33-.8-.8-1.43L7.71 5.3c-.5.62-.24 1.6.8 1.43l1.24-.35zM11.04 14.5v4.67c0 .87.96 1.37 1.67.87l3.5-2.5a1.17 1.17 0 000-1.74l-3.5-2.5c-.71-.5-1.67 0-1.67.87v.33zM11.04 9.5V4.83c0-.87-.96-1.37-1.67-.87L5.87 6.46a1.17 1.17 0 000 1.74l3.5 2.5c.71.5 1.67 0 1.67-.87V9.5zM6.16 13.8l-4.3-1.42c-1.04-.17-1.33.8-.8 1.43l2.24 2.65a1.17 1.17 0 001.92-.2l2.06-4.06c.34-.74-.35-1.49-1.12-1.24v.84z" />
    </svg>
  );
}
