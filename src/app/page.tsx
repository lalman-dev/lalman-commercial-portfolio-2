import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, Download, Mail, MessageCircle, MoveUpRight, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { approach, capabilities, experience, performance, siteConfig } from "@/data/site";

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-dot" /> SALES · BUSINESS DEVELOPMENT · CLIENT RELATIONSHIPS</div>
            <h1 id="hero-title">Business development.<br /><em>Customer relationships.</em><br />Commercial growth.</h1>
            <p className="hero-description">
              Experience across B2B and B2C business development and retail sales, with hands-on work in prospecting, consultative conversations, follow-up, CRM coordination and customer service.
            </p>
            <div className="hero-actions">
              {siteConfig.email ? (
                <a className="button button-dark" href={`mailto:${siteConfig.email}`}>
                  Email me <Mail size={16} />
                </a>
              ) : (
                <a className="button button-dark" href="#contact">
                  Contact details <ArrowUpRight size={17} />
                </a>
              )}
              {siteConfig.cvUrl ? (
                <a className="button button-outline" href={siteConfig.cvUrl} download>
                  Download CV <Download size={16} />
                </a>
              ) : (
                <span className="button button-outline button-disabled" aria-disabled="true" title="Add the approved commercial CV PDF to enable this download">
                  CV coming soon <Download size={16} />
                </span>
              )}
              <a className="text-link" href="#experience">Explore my experience <ArrowDown size={15} /></a>
            </div>
            <div className="hero-meta">
              <span>OPEN TO COMMERCIAL OPPORTUNITIES</span>
              <span className="meta-separator" />
              <span>{siteConfig.location}</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={0.12}>
          <div className="portrait-frame">
            <div className="portrait-overline">COMMERCIAL PROFILE <span>UAE · OPEN TO OPPORTUNITIES</span></div>
            <Image
              src="/images/lalman-portrait.webp"
              alt="Lalman wearing a charcoal suit in a warm studio portrait"
              fill
              priority
              sizes="(max-width: 900px) 82vw, 42vw"
              className="portrait-image"
            />
            <div className="portrait-index">01 / PROFILE</div>
            <div className="portrait-side-note">RELATIONSHIPS<br />WITH PURPOSE</div>
            <div className="portrait-caption">
              <span>THE PERSON BEHIND THE WORK</span>
              <span>LALMAN</span>
            </div>
          </div>
          <div className="visual-note"><span className="note-rule" /> A people-first approach to commercial growth.</div>
          <div className="hero-proofline"><span>01</span><div><strong>Business development</strong><small>Prospecting · Conversion · Follow-through</small></div><span className="proofline-divider" /><div><strong>Customer relationships</strong><small>Listening · Trust · Retention</small></div></div>
        </Reveal>
        <div className="hero-bottom-line"><span>01 — PERSONAL PROFILE</span><span>SCROLL TO DISCOVER <ArrowDown size={13} /></span></div>
      </section>

      <section className="intro-section" id="about" aria-labelledby="about-title">
        <div className="shell intro-grid">
          <Reveal>
            <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
            <h2 id="about-title">Commercial work is built on <em>trust and follow-through.</em></h2>
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="intro-lead">My experience spans business development and retail sales — two environments that have shaped how I communicate, understand customer needs and build lasting professional relationships.</p>
            <p>At Skillworld Academy, I worked with prospective students and institutions across B2B and B2C conversations, managed follow-ups and coordinated the journey from enquiry to enrolment. Earlier, at Max Fashion, I supported customers across men’s, women’s and children’s clothing while contributing to sales and store operations.</p>
            <p>My approach is practical: understand the need, communicate the value clearly, address concerns with patience and keep the next step moving. I am interested in sales, business development, customer and client relationships, and commercial coordination roles where I can contribute and grow with a team.</p>
            <div className="signature-line"><span className="signature-mark" aria-hidden="true" /><span>SALES · BUSINESS DEVELOPMENT · CLIENT RELATIONSHIPS</span></div>
          </Reveal>
        </div>
      </section>

      <section className="performance-section" id="performance" aria-labelledby="performance-title">
        <div className="shell">
          <Reveal>
            <SectionLabel number="02">PERFORMANCE SNAPSHOT</SectionLabel>
            <div className="performance-heading">
              <h2 id="performance-title">Commercial performance, measured with <em>clarity.</em></h2>
              <p>A snapshot of my individual performance at Skillworld Academy. Personal results and monthly targets are clearly distinguished.</p>
            </div>
          </Reveal>
          <div className="performance-dashboard-head"><div><span className="dashboard-overline">INDIVIDUAL PERFORMANCE</span><strong>Skillworld Academy</strong></div><div className="dashboard-legend"><span><i className="legend-result" /> Personal result</span><span><i className="legend-target" /> Monthly target</span></div></div>
          <div className="metrics-grid">
            {performance.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06} className="metric-card">
                <div className="metric-top"><span>0{index + 1}</span><span className="metric-kind">{item.kind}</span></div>
                <div className="metric-value">{item.value}</div>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </Reveal>
            ))}
          </div>
          <p className="metrics-footnote">Figures are based on personal performance information provided for this portfolio. They are not independently audited or presented as company-wide results.</p>
        </div>
      </section>

      <section className="expertise-section shell" id="expertise" aria-labelledby="expertise-title">
        <Reveal>
          <SectionLabel number="03">WHAT I BRING</SectionLabel>
          <div className="section-heading-row">
            <h2 id="expertise-title">Commercial capabilities, built through <em>customer-facing work.</em></h2>
            <p>Capabilities developed through prospecting, customer conversations, retail sales and consistent commercial follow-through.</p>
          </div>
        </Reveal>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.04} className="capability-row">
              <span className="capability-number">{item.number}</span>
              <div className="capability-main"><h3>{item.title}</h3><p>{item.description}</p></div>
              <ul>{item.items.map((skill) => <li key={skill}><Check size={13} />{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="shell">
          <Reveal>
            <SectionLabel number="04">PROFESSIONAL JOURNEY</SectionLabel>
            <div className="section-heading-row experience-heading">
              <h2 id="experience-title">A progression across <em>sales and business development.</em></h2>
              <p>Two consecutive full-time roles, progressing from retail customer service into B2B and B2C business development.</p>
            </div>
          </Reveal>
          <div className="timeline-intro"><span>CAREER HISTORY</span><p>Aug 2021 <i /> Jun 2026</p></div>
          <div className="timeline">
            {experience.map((job, index) => (
              <Reveal key={job.company} className="timeline-item" delay={index * 0.08}>
                <div className="timeline-marker"><span>0{index + 1}</span></div>
                <div className="timeline-content">
                  <div className="timeline-topline"><span>{job.period}</span><span>{job.location}</span></div>
                  <div className="job-heading"><div><h3>{job.company}</h3><p className="job-role">{job.role}</p></div><div className="job-heading-meta"><span className="job-type">{job.type}</span><span className="job-location-mark">{job.location}</span></div></div>
                  <p className="job-summary">{job.summary}</p>
                  <ul className="job-points">{job.points.map((point) => <li key={point}><span />{point}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section shell" id="approach" aria-labelledby="approach-title">
        <Reveal>
          <SectionLabel number="05">HOW I WORK</SectionLabel>
          <div className="approach-header"><h2 id="approach-title">A disciplined approach to <em>commercial relationships.</em></h2><p>The working habits I bring to prospecting, customer conversations and sales execution.</p></div>
        </Reveal>
        <div className="approach-grid">
          {approach.map((item, index) => (
            <Reveal key={item.title} className="approach-card" delay={index * 0.07}>
              <span>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <Reveal>
            <SectionLabel number="06">THE NEXT CONVERSATION</SectionLabel>
            <p className="contact-kicker">GOOD WORK BEGINS WITH A CONVERSATION.</p>
            <h2 id="contact-title">Let&apos;s discuss how I can <em>contribute.</em></h2>
            <p className="contact-copy">If you are hiring for sales, business development, client relationships or commercial operations, I would welcome a conversation about where my experience could support your team.</p>
            <div className="contact-actions">
              {siteConfig.email ? (
                <a className="button button-light" href={`mailto:${siteConfig.email}`}>Send an email <Mail size={16} /></a>
              ) : (
                <span className="button button-light button-disabled" aria-disabled="true">Email details to be added <Mail size={16} /></span>
              )}
              {siteConfig.cvUrl ? (
                <a className="button button-contact-outline" href={siteConfig.cvUrl} download>Download CV <Download size={16} /></a>
              ) : (
                <span className="button button-contact-outline button-disabled" aria-disabled="true">CV coming soon <Download size={16} /></span>
              )}
            </div>
          </Reveal>
          <div className="contact-aside">
            <span className="contact-aside-label">DIRECT CONTACT</span>
            <a className="contact-detail-link" href={`mailto:${siteConfig.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <a className="contact-detail-link" href={`tel:${siteConfig.whatsapp}`}>
              <Phone size={15} aria-hidden="true" />
              <span>+971 56 588 7134</span>
            </a>
            <a className="contact-detail-link contact-whatsapp-link" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
              <MessageCircle size={15} aria-hidden="true" />
              <span>Message on WhatsApp</span>
              <MoveUpRight size={12} aria-hidden="true" />
            </a>
            <span className="contact-aside-rule" />
            <span className="contact-aside-label">BASED IN</span>
            <span>{siteConfig.location}</span>
            <span className="contact-aside-rule" />
            <span className="contact-aside-label">FOCUS</span>
            <span>Sales · Business Development<br />Customer Relationships · Commercial Operations</span>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />

      <footer className="site-footer shell">
        <a className="wordmark footer-wordmark" href="#top">LALMAN<span>.</span></a>
        <p>Building relationships. Creating opportunities. Driving growth.</p>
        <a className="back-top" href="#top">BACK TO TOP <MoveUpRight size={14} /></a>
        <span className="copyright">© 2026 LALMAN</span>
      </footer>
    </main>
  );
}
