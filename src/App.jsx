import { useEffect, useState } from 'react';

const data = {
  email: 'mohamedkabeerwork@gmail.com',
  github: 'https://github.com/Kabeer-7080',
  linkedin: 'https://www.linkedin.com/in/mohamed-kabeer-yousuff-0298a63b6/',
};

const skills = [
  ['01', 'Programming', ['Python', 'C']],
  ['02', 'AI + machine learning', ['Machine Learning', 'Deep Learning', 'Scikit-learn']],
  ['03', 'Data science', ['NumPy', 'Pandas', 'Matplotlib']],
  ['04', 'Web development', ['HTML', 'CSS', 'React.js', 'Flask', 'Vite']],
  ['05', 'Tools + databases', ['VS Code', 'Git', 'GitHub', 'Google Colab', 'MySQL']],
];

const certificates = [
  { title: 'AI & Data Science Internship', issuer: 'Innolift Ventures Pvt. Ltd.', kind: 'Internship Certificate', date: '1 Jul – 31 Aug 2026', file: 'innolift-internship-certificate.png', image: true },
  { title: 'AWS Cloud Solutions Architect', issuer: 'Amazon Web Services', kind: 'Professional Certificate · 4 courses', date: '10 Nov 2026', file: 'aws-cloud-solutions-architect.pdf', verify: 'https://coursera.org/verify/professional-cert/VXKV21LFBO4F' },
  { title: 'Exam Prep: AWS Certified Solutions Architect - Associate', issuer: 'Amazon Web Services', kind: 'Course Certificate', date: '10 Nov 2026', file: 'aws-exam-prep-solutions-architect.pdf', verify: 'https://coursera.org/verify/TKQGLS1XASUK' },
  { title: 'Building Data Lakes on AWS', issuer: 'Amazon Web Services', kind: 'Course Certificate', date: '10 Nov 2026', file: 'building-data-lakes-aws.pdf', verify: 'https://coursera.org/verify/EY4WYX3LGF8O' },
  { title: 'Azure Practical - Cognitive Services', issuer: 'EDUCBA', kind: 'Course Certificate', date: '8 Nov 2026', file: 'azure-practical-cognitive-services.pdf', verify: 'https://coursera.org/verify/Z6OQNGF1KT7O' },
  { title: 'Architecting Solutions on AWS', issuer: 'Amazon Web Services', kind: 'Course Certificate', date: '24 Oct 2026', file: 'architecting-solutions-aws.pdf', verify: 'https://coursera.org/verify/HNSKCCMGVJA8' },
  { title: 'Machine Learning with Python: Build Real-World ML Models', issuer: 'IBM', kind: 'Course Certificate', date: '23 Oct 2026', file: 'machine-learning-with-python-ibm.pdf', verify: 'https://coursera.org/verify/P6JHKSRY72W6' },
  { title: 'Social Network Analysis', issuer: 'Johns Hopkins University', kind: 'Course Certificate', date: '21 Oct 2026', file: 'social-network-analysis-jhu.pdf', verify: 'https://coursera.org/verify/27YJXX0J5MSZ' },
  { title: 'Computer Networks and Network Security', issuer: 'IBM', kind: 'Course Certificate', date: '1 Sep 2026', file: 'computer-networks-network-security-ibm.pdf', verify: 'https://coursera.org/verify/FASVXKWLC77G' },
];

const nav = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Work', 'work'], ['Research', 'research'], ['Contact', 'contact']];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function Link({ href, children, className = '', ...props }) {
  return <a className={className} href={href} {...props}>{children}</a>;
}

function SectionHead({ number, eyebrow, title, note }) {
  return <div className="section-head reveal"><div><div className="eyebrow"><span>{number}</span> / {eyebrow}</div><h2>{title}</h2></div>{note && <p className="section-note">{note}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formError, setFormError] = useState('');
  const [active, setActive] = useState('');

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    nodes.forEach(node => observer.observe(node));
    const sections = document.querySelectorAll('main section[id]');
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));
    return () => { observer.disconnect(); navObserver.disconnect(); };
  }, []);

  const sendMessage = event => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setFormError('Please fill in each field before continuing.'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError('Please enter a valid email address.'); return; }
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`;
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setFormError('Your email app should open with the message ready to send.');
  };

  useEffect(() => {
    if (!resumeOpen) return;
    const close = e => { if (e.key === 'Escape') setResumeOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [resumeOpen]);

  return <>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Mohamed Kabeer, home"><span className="brand-mark">MK<span>.</span></span><span className="brand-caption">AI + DATA SCIENCE</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([label, id], i) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenuOpen(false)}><span className="nav-index">0{i + 1}</span>{label}</a>)}
      </nav>
      <a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-kicker reveal"><span className="status-dot" /> PORTFOLIO / INDIA / <span className="year">{new Date().getFullYear()}</span></div>
          <h1 className="hero-title reveal">Mohamed<br /><span className="title-outline">Kabeer</span><sup>MK—01</sup></h1>
          <div className="hero-bottom reveal"><div><p className="role">AI &amp; DATA SCIENCE STUDENT <span>↗</span></p><p className="tagline">Building intelligent solutions<br className="desktop-break" /> with AI and technology.</p></div>
            <div className="hero-intro"><p>Curious about what happens when intelligence meets imagination. I explore AI, machine learning, data, and the web to turn ideas into useful things.</p><div className="hero-actions"><a className="button button-lime" href="#work">Explore my work <Arrow diagonal /></a><button className="text-button" onClick={() => setResumeOpen(true)}>Resume <Arrow diagonal /></button></div></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Profile card for Mohamed Kabeer"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="hero-profile"><div className="profile-top"><span><i/> PROFILE / AI + DS</span><b>INDIA · 2026</b></div><div className="profile-center"><div className="profile-avatar"><span>MK</span><i>✳</i></div><div className="profile-copy"><strong>Mohamed Kabeer</strong><span>AI &amp; Data Science Student</span></div></div><div className="profile-bottom"><span>CURIOUS BY DEFAULT</span><span>BUILD / LEARN / REPEAT ↗</span></div></div><div className="profile-chip profile-chip-top"><span>✳</span><div><b>Artificial intelligence</b><small>Learning + building</small></div></div><div className="profile-chip profile-chip-bottom"><span>⌘</span><div><b>Full-stack development</b><small>From models to interfaces</small></div></div><div className="art-label art-label-top">IDEAS → SYSTEMS</div><div className="art-label art-label-bottom">THINK / BUILD / REPEAT</div><div className="orbit-spark">✳</div></div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
        <div className="hero-social"><Link href={data.github} target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></Link><Link href={data.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></Link></div>
      </section>

      <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>ARTIFICIAL INTELLIGENCE <b>✳</b> DATA SCIENCE <b>✳</b> MACHINE LEARNING <b>✳</b> BUILDING WHAT’S NEXT <b>✳</b></span>)}</div></div>

      <section id="about" className="section about-section"><SectionHead number="01" eyebrow="A LITTLE CONTEXT" title={<>Curiosity, meet<br /><em>code.</em></>} note="THE PERSON BEHIND THE PROJECTS" />
        <div className="about-layout reveal"><div className="about-stamp"><div className="stamp-inner"><span>MK</span><b>AI / DS</b><i>◉</i></div><span className="stamp-caption">LEARNING BY MAKING · INDIA</span></div><div className="about-copy"><p className="lead">I’m Mohamed Kabeer, an AI and Data Science student passionate about building intelligent applications using Artificial Intelligence, Machine Learning, and modern web technologies.</p><p>I enjoy exploring new technologies, developing practical projects, solving problems, and turning ideas into working applications. I’m here to keep learning and grow as an AI and technology professional.</p><div className="about-facts"><div><span>01 / STUDYING</span><strong>AI &amp; Data Science</strong></div><div><span>02 / EXPLORING</span><strong>AI · ML · Web</strong></div><div><span>03 / AIMING FOR</span><strong>Tech that matters</strong></div></div></div></div>
      </section>

      <section id="skills" className="section skills-section"><SectionHead number="02" eyebrow="THE TOOLKIT" title={<>Things I’m<br /><em>learning to wield.</em></>} note="TOOLS + TOPICS I’VE CONFIRMED" /><div className="skills-list">{skills.map(([num, title, items]) => <article className="skill-row reveal" key={num}><span className="skill-num">/{num}</span><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div><span className="skill-plus">+</span></article>)}</div></section>

      <section id="experience" className="section experience-section"><SectionHead number="03" eyebrow="IN THE FIELD" title={<>Experience<br /><em>in progress.</em></>} note="PRACTICE IS THE POINT" /><div className="experience-list">
        <article className="experience-card reveal"><div className="exp-marker"><span>01</span><i /></div><div className="exp-main"><div className="exp-top"><div><span className="exp-kind">AI + DATA SCIENCE / INTERN</span><h3>InnoLift Ventures<br /><span>Pvt. Ltd.</span></h3></div><span className="exp-mode">ONLINE ↗</span></div><p>Participated in practical development activities involving Python programming, Machine Learning, frontend and backend web development, and AI application deployment.</p><div className="exp-meta"><span>INNOTRACK INTERNSHIP PROGRAM</span><span>01 JUL — 31 AUG 2026</span><span>60 DAYS</span></div><div className="exp-project"><span>INTERNSHIP PROJECT</span><a href="#project-finguard">FinGuard <Arrow diagonal /></a></div></div></article>
        <article className="experience-card reveal"><div className="exp-marker"><span>02</span><i /></div><div className="exp-main"><div className="exp-top"><div><span className="exp-kind">DATA ANALYTICS / INTERN</span><h3>Codec Technologies<br /><span>Pvt. Ltd.</span></h3></div><span className="exp-mode">INTERNSHIP ↗</span></div><p>Completed an internship program focused on Data Analytics.</p><div className="exp-meta"><span>AICTE + ICAC APPROVED PROGRAM</span><span>01 JUL — 21 JUL 2026</span></div></div></article>
        </div></section>

      <section id="work" className="section work-section"><SectionHead number="04" eyebrow="SELECTED WORK" title={<>Ideas made<br /><em>tangible.</em></>} note="A FIRST LOOK AT WHAT I’VE BUILT" /><article className="project-card reveal" id="project-finguard"><div className="project-visual"><div className="project-visual-grid"/><div className="dashboard-window"><div className="dash-top"><span>FINGUARD / RISK CONSOLE</span><i>● LIVE ASSESSMENT</i></div><div className="dash-body"><div className="risk-card"><span>RISK PROFILE</span><strong>FG<span>—</span></strong><div className="risk-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><small>INTELLIGENCE / 01</small></div><div className="risk-side"><div><span>LOAN</span><b>Assessment</b></div><div><span>FRAUD</span><b>Detection</b></div><div><span>AI</span><b>Explainable</b></div></div></div><div className="dash-bottom"><span>FINANCIAL SIGNALS → INSIGHT</span><span>▧ ▧ ▧</span></div></div><div className="visual-orbit"/></div>
          <div className="project-info"><div className="project-heading"><div><span className="project-type">AI / MACHINE LEARNING / FULL-STACK</span><h3>Fin<span>Guard</span></h3></div><span className="project-number">PROJECT / 001</span></div><p>AI-powered web application designed to analyze loan applications and financial transactions. Generates risk scores and assessment results to support financial risk analysis.</p><div className="feature-grid"><span>Loan risk assessment</span><span>Fraud detection</span><span>Explainable AI with SHAP</span><span>Analyst dashboard</span><span>Assessment history</span><span>CSV + PDF reports</span></div><div className="project-stack"><span>REACT 19</span><span>VITE</span><span>FASTAPI</span><span>PYTHON</span><span>MYSQL</span><span>SQLALCHEMY</span><span>SCIKIT-LEARN</span><span>SHAP</span><span>JWT</span></div><div className="project-footer"><span>BUILT DURING INNOTRACK INTERNSHIP · INNOLIFT VENTURES</span><span>01 / 01</span></div></div></article><div className="future-project reveal"><span>MORE WORK, WHEN IT’S READY.</span><span>Project slots are ready for your next build. <a href="#contact">Let’s add it <Arrow diagonal /></a></span></div></section>

      <section id="research" className="section research-section"><SectionHead number="05" eyebrow="RESEARCH / 2026" title={<>Protecting the<br /><em>signal.</em></>} note="PRIVACY-PRESERVING CYBER INTELLIGENCE" /><article className="research-card reveal"><div className="research-visual"><span className="research-index">IEEE / CSNT 2026</span><div className="network-art"><div className="net-ring r1"/><div className="net-ring r2"/><div className="net-ring r3"/><i className="net-node n1"/><i className="net-node n2"/><i className="net-node n3"/><i className="net-node n4"/><i className="net-node n5"/><span>SHARED<br />INSIGHT</span></div><div className="research-foot"><span>FEDERATED BY DESIGN</span><span>↗</span></div></div><div className="research-copy"><span className="research-label">RESEARCH PAPER / MOHAMED KABEER YOUSUF</span><h3>A Privacy-Guaranteed Federated Big Data Analytics Architecture for Cross-Organizational Cyber Threat Intelligence Sharing</h3><p className="research-abstract">Explores a privacy-preserving architecture for sharing cyber threat intelligence across organizations, bringing federated learning and big data analytics together while keeping sensitive data protected.</p><div className="research-topics">{['Federated Learning', 'Cybersecurity', 'Big Data Analytics', 'Differential Privacy', 'Secure Aggregation', 'Privacy-Preserving ML'].map(t => <span key={t}>{t}</span>)}</div><div className="conference"><span>15TH IEEE INTERNATIONAL CONFERENCE ON COMMUNICATION SYSTEMS AND NETWORK TECHNOLOGIES</span><p>7–9 April 2026 · Prince Mohammad Bin Fahd University<br />Al Khobar, Saudi Arabia</p></div><a className="button button-lime" href="https://doi.org/10.1109/CSNT69054.2026.11502310" target="_blank" rel="noreferrer">View paper <Arrow diagonal /></a></div></article></section>

      <section id="certifications" className="section cert-section"><SectionHead number="06" eyebrow="PROOF + PRACTICE" title={<>The work<br /><em>is documented.</em></>} note="9 CERTIFICATES + INTERNSHIP" /><div className="cert-grid">{certificates.map((cert, i) => <article className="cert-card reveal" key={cert.file}>{cert.image ? <a className="internship-cover" href={`/certificates/${cert.file}`} target="_blank" rel="noreferrer" aria-label="Open internship certificate"><img src={`/certificates/${cert.file}`} alt="Internship completion certificate issued by Innolift Ventures to Mohamed Kabeer Yousuff" /></a> : <div className="coursera-cover"><span>COURSERA / {String(i).padStart(2, '0')}</span><strong>LEARNING<br /><em>IN MOTION</em></strong><span>{cert.kind}</span><i aria-hidden="true">↗</i></div>}<div className="cert-details"><span>{cert.issuer.toUpperCase()}</span><h3>{cert.title}</h3><p>{cert.date} · {cert.kind}</p><div className="cert-actions"><a href={`/certificates/${cert.file}`} target="_blank" rel="noreferrer">View {cert.image ? 'Certificate' : 'PDF'} <Arrow diagonal /></a><a href={`/certificates/${cert.file}`} download>Download <Arrow diagonal /></a></div>{cert.verify && <a className="verify-link" href={cert.verify} target="_blank" rel="noreferrer">Verify on Coursera <Arrow diagonal /></a>}</div></article>)}</div><p className="cert-note">Coursera certificate PDFs and the Innolift internship certificate are included in the portfolio. Coursera items link to verification pages where available.</p></section>

      <section className="resume-band reveal"><div><span className="eyebrow">GOOD THINGS, IN ONE PLACE</span><h2>Want the short<br />version?</h2></div><div><p>The resume download is waiting for your real PDF. Add it when ready, and this button can link straight to it.</p><button className="button button-dark" onClick={() => setResumeOpen(true)}>Resume PDF <Arrow diagonal /></button></div><span className="resume-orbit" aria-hidden="true">MK</span></section>

      <section id="contact" className="section contact-section"><SectionHead number="07" eyebrow="OPEN CHANNEL" title={<>Have a good<br /><em>one in mind?</em></>} note="LET’S MAKE SOMETHING USEFUL" /><div className="contact-layout"><div className="contact-side reveal"><p>For project conversations, questions, or just to say hello. Pick the channel that suits you.</p><a className="email-link" href={`mailto:${data.email}`}>{data.email} <Arrow diagonal /></a><div className="social-links"><Link href={data.github} target="_blank" rel="noreferrer"><span>GITHUB</span><Arrow diagonal /></Link><Link href={data.linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span><Arrow diagonal /></Link></div><div className="availability"><span className="status-dot"/> OPEN TO A CONVERSATION</div></div><form className="contact-form reveal" onSubmit={sendMessage} noValidate><div className="form-row"><label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} autoComplete="name" placeholder="How should I call you?" /></label><label>Your email<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} autoComplete="email" placeholder="you@example.com" /></label></div><label>Subject<input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="What’s this about?" /></label><label>Your message<textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows="4" placeholder="Tell me a little about it…" /></label><div className="form-submit"><button className="button button-lime" type="submit">Open email <Arrow diagonal /></button><span>{formError || 'Opens your email app with the message ready.'}</span></div></form></div></section>
    </main>

    <footer className="footer"><a className="footer-brand" href="#home">Mohamed Kabeer<span>®</span></a><span>AI &amp; DATA SCIENCE STUDENT</span><div><Link href={data.github} target="_blank" rel="noreferrer">GITHUB ↗</Link><Link href={data.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</Link><a href={`mailto:${data.email}`}>EMAIL ↗</a></div><span>© {new Date().getFullYear()} · MADE WITH INTENTION</span></footer>

    {resumeOpen && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setResumeOpen(false); }}><section className="asset-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setResumeOpen(false)} aria-label="Close">×</button><span className="eyebrow">ASSET NEEDED</span><h2 id="modal-title">Let’s add the real PDF.</h2><p>No resume or certificate PDFs were supplied in the project files. Put your resume at <code>public/resume.pdf</code>, or originals in <code>public/certificates/</code>. Then the buttons can open and download them directly.</p><button className="button button-lime" onClick={() => setResumeOpen(false)}>Got it <Arrow /></button></section></div>}
  </>;
}

export default App;
