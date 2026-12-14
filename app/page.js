import Link from 'next/link';

const services = [
  { n: '01', title: 'Websites', text: 'Individuelle Websites, die eure Marke professionell präsentieren und aus Besuchern Anfragen machen.', tags: ['Webdesign', 'Responsive', 'SEO-Basics'] },
  { n: '02', title: 'Apps & Software', text: 'Digitale Werkzeuge und maßgeschneiderte Anwendungen, die Abläufe vereinfachen und Zeit sparen.', tags: ['Web-Apps', 'Dashboards', 'Automatisierung'] },
  { n: '03', title: 'Digitale Produkte', text: 'Eigene Softwarelösungen und digitale Produkte – durchdacht entwickelt und einfach nutzbar.', tags: ['SaaS', 'Lizenzen', 'Plattformen'] },
  { n: '04', title: 'Hosting & Betreuung', text: 'Auch nach dem Launch an eurer Seite: mit Updates, Wartung, Hosting und technischem Support.', tags: ['Hosting', 'Wartung', 'Support'] },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <Link className="brand" href="/" aria-label="K und W Digital Startseite"><img className="brand-logo" src="/kw-logo.png" alt="K & W Digital GbR" /></Link>
          <div className="nav-links"><a href="#leistungen">Leistungen</a><a href="#projekte">Projekte</a><a href="#arbeitsweise">Arbeitsweise</a><a href="#kontakt">Kontakt</a></div>
          <a className="nav-cta" href="#kontakt">Projekt anfragen <span>↗</span></a>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> DIGITALE LÖSUNGEN AUS RHEINE</div>
          <h1>Wir machen aus<br /><span className="gradient">Ideen digitale</span><br />Möglichkeiten.</h1>
          <p className="hero-lead">Websites, Apps und Software, die Dinge einfacher machen. Klar gestaltet, durchdacht entwickelt und passend zu eurem Unternehmen.</p>
          <div className="hero-actions"><a className="button primary" href="#kontakt">Projekt besprechen <span>↗</span></a><a className="text-link" href="#leistungen">Was wir machen <span>↓</span></a></div>
          <div className="hero-note"><span className="note-line" /> Persönlich. Modern. Zuverlässig.</div>
        </div>
        <div className="hero-visual" aria-label="Abstrakte digitale Visualisierung">
          <div className="visual-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="core"><div className="core-inner">K<span>&</span>W</div><small>DIGITAL</small></div>
          <div className="float-card card-top"><span className="mini-dot"/> DIGITAL DEVELOPMENT <b>01 / 04</b></div>
          <div className="float-card card-bottom"><span className="code-icon">⌘</span><div><b>Built for what’s next.</b><small>Web · Apps · Software</small></div></div>
          <div className="visual-caption">IDEAS INTO DIGITAL REALITY <span>●</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>01 — 04</span></div>
      </section>

      <section className="intro section container">
        <div className="section-kicker">/ WAS UNS ANTREIBT</div>
        <div className="intro-content"><h2>Gute digitale Lösungen<br />beginnen mit <span>einer guten Idee.</span></h2><p>Wir verbinden Gestaltung und Technologie, um digitale Lösungen zu entwickeln, die nicht nur gut aussehen, sondern im Alltag wirklich weiterhelfen. Von der ersten Idee bis zur laufenden Betreuung.</p></div>
      </section>

      <section id="leistungen" className="services section">
        <div className="container">
          <div className="section-head"><div><div className="section-kicker">/ WAS WIR ANBIETEN</div><h2>Digital. Durchdacht.<br /><span>Auf den Punkt.</span></h2></div><p>Ob erster Webauftritt oder individuelle Anwendung: Wir finden eine passende digitale Lösung für eure Anforderungen.</p></div>
          <div className="service-grid">{services.map((s) => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / SERVICE</span><span className="arrow">↗</span></div><h3>{s.title}</h3><p>{s.text}</p><div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section id="projekte" className="projects section container">
        <div className="section-head"><div><div className="section-kicker">/ EINBLICKE IN UNSERE ARBEIT</div><h2>Digitale Ideen.<br /><span>Greifbar gemacht.</span></h2></div><p>Ein Einblick in unterschiedliche Lösungstypen, die wir konzipieren und entwickeln können. Die folgenden Darstellungen sind beispielhafte Konzeptprojekte.</p></div>
        <div className="project-grid">
          <article className="project-card project-wide"><div className="project-art art-dashboard"><div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>BUSINESS DASHBOARD</span></div><div className="mock-body"><div className="mock-side"/><div className="mock-content"><b>Übersicht</b><div className="mock-stats"><i/><i/><i/></div><div className="mock-chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div></div></div><div className="project-info"><div><span className="project-type">KONZEPTPROJEKT · WEB-APP</span><h3>Business Dashboard</h3><p>Eine zentrale Oberfläche, um Kennzahlen, Aufgaben und Geschäftsabläufe übersichtlich im Blick zu behalten.</p></div><span className="project-arrow">↗</span></div></article>
          <article className="project-card"><div className="project-art art-mobile"><div className="phone-mock"><div className="phone-notch"/><div className="phone-brand">YOUR<br/><b>SPACE.</b></div><div className="phone-tile"/><div className="phone-lines"/><div className="phone-button"/></div></div><div className="project-info"><div><span className="project-type">KONZEPTPROJEKT · MOBILE APP</span><h3>Service App</h3><p>Eine mobile Anwendung für Anfragen, Informationen und einfache Abläufe unterwegs.</p></div><span className="project-arrow">↗</span></div></article>
          <article className="project-card"><div className="project-art art-commerce"><div className="shop-mock"><span>OBJECTS / 01</span><b>Less,<br/>but better.</b><div className="shop-object"/><small>CURATED DIGITAL STORE</small></div></div><div className="project-info"><div><span className="project-type">KONZEPTPROJEKT · E-COMMERCE</span><h3>Digitaler Shop</h3><p>Ein klar strukturierter Online-Auftritt für Produkte, Buchungen oder digitale Angebote.</p></div><span className="project-arrow">↗</span></div></article>
        </div>
        <p className="projects-note">Hinweis: Dies sind illustrative Konzeptdarstellungen und keine veröffentlichten Kundenreferenzen.</p>
      </section>

      <section id="arbeitsweise" className="approach section container">
        <div className="section-kicker">/ ZUSAMMENARBEIT</div>
        <div className="approach-layout"><h2>Von der Idee<br />bis zum <span>Go-live.</span></h2><div className="steps"><div className="step"><b>01</b><div><h3>Verstehen</h3><p>Wir hören zu, lernen eure Ziele kennen und klären, was wirklich gebraucht wird.</p></div></div><div className="step"><b>02</b><div><h3>Konzipieren & gestalten</h3><p>Aus Anforderungen wird ein klarer Plan – mit einem Design, das zu euch passt.</p></div></div><div className="step"><b>03</b><div><h3>Entwickeln</h3><p>Wir setzen die Lösung technisch sauber, responsiv und mit Blick auf die Zukunft um.</p></div></div><div className="step"><b>04</b><div><h3>Weiterentwickeln</h3><p>Nach dem Start bleiben wir erreichbar und unterstützen bei Pflege und Ausbau.</p></div></div></div></div>
      </section>

      <section className="statement"><div className="container statement-inner"><span className="section-kicker">/ UNSER ANSPRUCH</span><p>Technologie ist kein Selbstzweck.<br /><span>Sie soll Menschen und Unternehmen weiterbringen.</span></p><div className="statement-sign">K&W DIGITAL <span>— RHEINE</span></div></div></section>

      <section id="kontakt" className="contact section container"><div className="contact-panel"><div className="contact-left"><div className="section-kicker">/ LASS UNS SPRECHEN</div><h2>Eine Idee im Kopf?<br /><span>Machen wir was draus.</span></h2><p>Erzählt uns, was ihr vorhabt. Wir melden uns persönlich und schauen gemeinsam, wie wir euch digital unterstützen können.</p><a className="button primary" href="mailto:info@kw-digital.online?subject=Projektanfrage%20an%20K%20%26%20W%20Digital">E-Mail schreiben <span>↗</span></a></div><div className="contact-right"><span className="contact-label">SCHREIBT UNS</span><a className="email-link" href="mailto:info@kw-digital.online">info@kw-digital.online <span>↗</span></a><div className="contact-divider"/><span className="contact-label">TELEFON</span><a className="phone-link" href="tel:+4915731422680">0157 31422680 ↗</a><div className="contact-divider"/><span className="contact-label">STANDORT</span><p>Rheine<br />Münsterland · Deutschland</p><div className="contact-divider"/><span className="contact-label">WAS WIR MACHEN</span><p>Websites · Apps · Software<br />Hosting · Digitale Produkte</p></div></div></section>

      <footer className="footer"><div className="container footer-main"><Link className="brand" href="/"><img className="brand-logo" src="/kw-logo.png" alt="K & W Digital GbR" /></Link><p>Digitale Lösungen.<br />Modern gedacht.</p><div className="footer-links"><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link><a href="mailto:info@kw-digital.online">E-Mail</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} K & W Digital GbR</span><span>MADE WITH PURPOSE <b>✳</b></span></div></footer>
    </main>
  );
}
