import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Sun, Moon, Menu, X, Code2, GraduationCap, Braces, Smartphone, Database, Layers3, Wrench, Palette, Send, Phone, Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArchitectureVisual } from '@/components/architecture-visual';

const CV_URL = '/CV_KUEVI_Essi_Jasmine.pdf';
const CV_NAME = 'CV_KUEVI_Essi_Jasmine.pdf';
import { experiences, filterProjects, filters, skills, type ProjectFilter } from '@/lib/portfolio';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'KUEVI Essi Jasmine — Développeuse Full Stack & Big Data' },
    { name: 'description', content: 'Portfolio de KUEVI Essi Jasmine à Lomé : projets web et mobiles, architecture logicielle, expériences et Master 1 Big Data.' },
    { property: 'og:title', content: 'KUEVI Essi Jasmine — Développeuse Full Stack & Big Data' },
    { property: 'og:description', content: 'Découvrez mes projets, mon parcours et mes compétences en développement logiciel et Big Data.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const navigation = [{ id: 'a-propos', label: 'À propos' }, { id: 'experiences', label: 'Expériences' }, { id: 'projets', label: 'Projets' }, { id: 'competences', label: 'Compétences' }, { id: 'formation', label: 'Formation' }, { id: 'contact', label: 'Contact' }];
const skillIcons = [Braces, Smartphone, Database, Layers3, Wrench, Palette];

function ProjectArt({ id, name }: { id: string; name: string }) {
  return <div className={`project-art ${id}`} aria-hidden="true"><div className="mini-window"><div className="mini-top"><i/><i/><i/><span>{name}</span></div><div className="mini-body"><div className="mini-sidebar"><i/><i/><i/><i/><i/></div><div className="mini-content"><b>{id === 'scolaris' ? 'Tableau de bord' : id === 'factiva' ? 'Vue d’ensemble' : id === 'medilink' ? 'Suivi des patients' : id === 'mobile' ? 'Messages' : 'Registre des naissances'}</b><div className="mini-metrics"><div>128</div><div>24</div><div>98 %</div></div>{[1,2,3,4,5].map(row => <div className="mini-row" key={row}><i/><i/><i/></div>)}</div></div></div></div>;
}

function Index() {
  const [filter, setFilter] = useState<ProjectFilter>('Tous');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState('');
  const [contactReady, setContactReady] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoomOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [zoomOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    navigation.forEach(item => { const element = document.getElementById(item.id); if (element) observer.observe(element); });
    return () => { observer.disconnect(); document.documentElement.classList.remove('dark'); };
  }, []);

  useEffect(() => {
    const selectors = '.stat, .experience, .project-card, .skill-card, .education-item, .language-row, .contact-link';
    const cards = Array.from(document.querySelectorAll<HTMLElement>(selectors));

    cards.forEach((card) => {
      const siblings = card.parentElement
        ? Array.from(card.parentElement.querySelectorAll<HTMLElement>(`:scope > ${card.tagName.toLowerCase()}`))
        : [card];
      const indexInGroup = Math.max(0, siblings.indexOf(card));
      card.classList.remove('is-visible');
      card.classList.add('reveal-card');
      card.style.setProperty('--reveal-delay', `${(indexInGroup % 4) * 180}ms`);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
    );

    cards.forEach((card) => revealObserver.observe(card));
    return () => revealObserver.disconnect();
  }, [filter]);

  function toggleTheme() { setDark(!dark); document.documentElement.classList.toggle('dark', !dark); }
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject') || 'Contact depuis le portfolio');
    const body = `${String(data.get('message') || '')}\n\n${String(data.get('name') || '')}\n${String(data.get('email') || '')}`;
    window.location.href = `mailto:jojokuevi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactReady(true);
  }
  return <>
    <header className="site-header no-print"><div className="container-wide"><div className="header-row">
      <a className="brand min-w-0" href="#accueil" aria-label="Jasmine.K, accueil"><i className="brand-mark" aria-hidden="true">JK</i>Jasmine<span>.K</span></a>
      <nav aria-label="Navigation principale" className="desktop-nav">{navigation.map(item => <a className={`nav-link ${active === item.id ? 'active' : ''}`} key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild variant="ghost" size="icon" title="GitHub"><a href="https://github.com/JasmineKuevi" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={15}/></a></Button>
        <Button asChild variant="ghost" size="icon" title="LinkedIn"><a href="https://www.linkedin.com/in/essi-jasmine-kuevi-646752358" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15}/></a></Button>
        <Button variant="ghost" size="icon" aria-label={dark ? 'Activer le mode clair' : 'Activer le mode sombre'} title={dark ? 'Mode clair' : 'Mode sombre'} onClick={toggleTheme}>{dark ? <Sun size={15}/> : <Moon size={15}/>}</Button>
        <Button asChild className="header-cv" size="sm"><a href={CV_URL} download={CV_NAME}><Download/> Télécharger mon CV</a></Button>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button>
      </div>
    </div><nav className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Navigation mobile">{navigation.map(item => <a className="nav-link" href={`#${item.id}`} key={item.id} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<a className="nav-link" href={CV_URL} download={CV_NAME}>Télécharger mon CV <Download size={12} className="inline"/></a></nav></div></header>

    <main><section id="accueil" className="container-wide hero editorial-hero">
      <div className="hero-heading reveal">
        <div className="availability"><span className="status-dot"/><span>Disponible pour opportunités <span className="availability-divider">•</span> Master 1 Big Data</span></div>
        <h1>KUEVI Essi <span>Jasmine<span className="hero-period">.</span></span></h1>
        <p className="hero-subtitle">Développeuse Logicielle Full Stack <span className="hero-role-dash">—</span></p>
        <p className="hero-specialties">Architecture Logicielle <span>•</span> Web <span>•</span> Mobile & Big Data</p>
      </div>
      <div className="hero-bento">
        <div className="hero-introduction reveal">
          <div className="hero-intro-label"><span className="hero-rule"/>DE LA CONCEPTION À LA DONNÉE</div>
          <p className="hero-description">Diplômée en <strong>Architecture des Logiciels</strong> à ESGIS Togo, avec une <strong>Mention Très-Bien en soutenance</strong>, je poursuis actuellement un <strong>Master 1 Big Data</strong>.</p>
          <p className="hero-description hero-description-secondary">Je conçois des applications web et mobiles fiables, des API structurées et des solutions orientées données.</p>
          <div className="hero-actions"><Button asChild><a href="#projets">Voir mes projets <ArrowUpRight/></a></Button><Button asChild variant="outline"><a href={CV_URL} target="_blank" rel="noopener noreferrer"><Download/> Télécharger mon CV</a></Button><Button asChild variant="ghost"><a href="#contact"><Mail/> Me contacter</a></Button></div>
          <div className="quick-links"><Button asChild variant="link"><a href="https://github.com/JasmineKuevi" target="_blank" rel="noreferrer"><Github size={14}/>GitHub</a></Button><Button asChild variant="link"><a href="https://www.linkedin.com/in/essi-jasmine-kuevi-646752358" target="_blank" rel="noreferrer"><Linkedin size={14}/>LinkedIn</a></Button><Button asChild variant="link"><a href="mailto:jojokuevi@gmail.com"><Mail size={14}/>Email</a></Button><span><MapPin size={14}/>Lomé, Togo</span></div>
        </div>
        <ArchitectureVisual/>
      </div>
    </section>

    <div className="stats-band"><div className="container-wide stats-grid">{[{ value: '3+', label: 'Expériences professionnelles' },{ value: '5+', label: 'Projets conçus & développés' },{ value: 'Master 1', label: 'Big Data · En cours' },{ value: 'Très-Bien', label: 'Mention · Soutenance de Licence' }].map(stat => <div className="stat" key={stat.value}><strong>{stat.value}</strong><small>{stat.label}</small></div>)}</div></div>

    <section id="a-propos" className="section"><div className="container-wide about-grid"><div><div className="eyebrow">À propos de moi</div><h2>La rigueur de l’ingénierie.<br/><span className="text-primary">La curiosité de la data.</span></h2><p className="section-intro">Concevoir avec méthode. Développer avec passion.</p></div><div className="about-copy"><p>Je suis <strong className="text-foreground">KUEVI Essi Jasmine</strong>, développeuse logicielle basée à Lomé, au Togo. De la conception UML au déploiement, j’aime transformer des besoins concrets en solutions numériques fiables, utiles et intuitives.</p><p>Mon parcours allie <strong className="text-foreground">ingénierie logicielle et analyse de données</strong> : développement Full Stack, bases de données relationnelles et assurance qualité. Aujourd’hui, mon Master en Big Data ouvre de nouvelles perspectives pour créer des applications orientées données.</p><div className="about-tags"><span className="tech-tag">Architecture logicielle</span><span className="tech-tag">Développement Full Stack</span><span className="tech-tag">Big Data</span></div></div></div></section>

    <section id="experiences" className="section section-white"><div className="container-wide"><div className="eyebrow">Mon parcours professionnel</div><h2>Des expériences, des apprentissages.</h2><p className="section-intro">Une approche polyvalente, nourrie par le terrain et les défis techniques.</p><div className="timeline">{experiences.map(experience => <article className="experience" key={experience.company}><div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"><div className="min-w-0"><h3>{experience.title}</h3><h4>{experience.company}</h4><div className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground"><MapPin size={11} className="shrink-0"/>{experience.location}</div></div><span className="experience-date">{experience.date}</span></div>{experience.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</article>)}</div></div></section>

    <section id="projets" className="section"><div className="container-wide"><div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]"><div className="min-w-0"><div className="eyebrow">Sélection de réalisations</div><h2>Des idées devenues solutions.</h2><p className="section-intro">Web, architecture et mobile : des projets pensés pour des besoins réels.</p></div><div className="flex flex-wrap gap-1" role="group" aria-label="Filtrer les projets">{filters.map(item => <Button key={item} size="sm" variant={filter === item ? 'default' : 'ghost'} className="text-[10px]" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</Button>)}</div></div>
      <div className="projects-grid">{filterProjects(filter).map(project => <article className="project-card" key={project.id}>{project.id === 'scolaris' && project.url ? <a className="project-preview" href={project.url} target="_blank" rel="noreferrer" aria-label="Ouvrir la démo live de SCOLARIS"><img src={"/scolaris_preview.png"} alt="Aperçu de l’interface SCOLARIS" width={1897} height={900} loading="lazy"/><span className="live-badge">Démo Live <ArrowUpRight size={12}/></span></a> : project.id === 'factiva' ? <button type="button" className="project-preview w-full cursor-zoom-in text-left" onClick={() => setZoomOpen(true)} aria-label="Agrandir l’aperçu de FACTIVA"><img src={"/factiva_preview.png"} alt="Aperçu de l’interface FACTIVA : des factures pro en 30 secondes" width={1897} height={907} loading="lazy"/><span className="live-badge">Maquette SaaS</span></button> : <ProjectArt id={project.id} name={project.name}/>}<div className="project-body"><div className="mb-3 flex items-center gap-1.5 text-[9px] font-semibold text-primary">{project.id === 'scolaris' ? <span className="status-dot"/> : <Check size={11}/>} {project.status}</div><h3>{project.name}</h3><p className="mt-1 text-[11px] font-medium">{project.subtitle}</p><p className="project-meta">{project.type} · {project.date}</p><p className="description">{project.description}</p><div className="flex flex-wrap gap-1.5">{project.stack.map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}</div><div className="project-footer">{project.url ? <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">Voir la démo live <ExternalLink size={13}/></a> : <span className="text-muted-foreground">{project.id === 'factiva' ? 'En conception' : 'Projet réalisé'} <span className="ml-1">— {project.category}</span></span>}</div></div></article>)}</div>
    </div></section>

    <section id="competences" className="section section-white"><div className="container-wide"><div className="eyebrow">Mon savoir-faire</div><h2>Un socle technique. Une vision créative.</h2><p className="section-intro">Les technologies et méthodes que je mobilise pour donner vie aux projets.</p><div className="skill-grid">{skills.map((skill, index) => { const Icon = skillIcons[index] ?? Code2; return <article className="skill-card" key={skill.title}><Icon size={24}/><h3>{skill.title}</h3><div className="about-tags">{skill.items.map(item => <span className="tech-tag" key={item}>{item}</span>)}</div></article>; })}</div></div></section>

    <section id="formation" className="section"><div className="container-wide"><div className="eyebrow">Formation & langues</div><h2>Apprendre, approfondir, évoluer.</h2><div className="education-grid"><div><article className="education-item"><span className="text-[10px] font-semibold text-primary">Novembre 2026 – En cours</span><h3 className="mt-2">Master 1 — Spécialité Big Data</h3><p>ESGIS TOGO · Lomé</p></article><article className="education-item"><span className="text-[10px] font-semibold text-primary">2022 – 2025</span><h3 className="mt-2">Licence Professionnelle en Informatique</h3><p>Spécialité Architecture des Logiciels<br/>ESGIS TOGO · Lomé<br/>Mention académique : Assez-Bien<br/><strong className="text-foreground">Soutenance du projet de Licence : Mention Très-Bien</strong></p></article></div><div><h3 className="flex items-center gap-2 text-sm font-semibold"><GraduationCap size={18} className="text-primary"/>Langues</h3><div className="language-row"><strong>Français</strong><span className="text-muted-foreground">Excellente maîtrise</span></div><div className="language-row"><strong>Anglais</strong><span className="text-right text-muted-foreground">Intermédiaire, en progression</span></div></div></div></div></section>

    <section id="contact" className="section section-white"><div className="container-wide contact-grid"><div><div className="eyebrow">Construisons la suite</div><h2>Un projet ?<br/><span className="text-primary">Parlons-en.</span></h2><p className="section-intro">Une opportunité, une collaboration ou une idée à partager ?<br/>Je serais ravie d’échanger avec vous.</p><a className="contact-link" href="mailto:jojokuevi@gmail.com"><Mail size={19}/><div><small>Email</small>jojokuevi@gmail.com</div><ArrowUpRight size={14}/></a><a className="contact-link" href="https://wa.me/22896814656" target="_blank" rel="noreferrer"><Phone size={19}/><div><small>Téléphone / WhatsApp</small>+228 96 81 46 56</div><ArrowUpRight size={14}/></a><a className="contact-link" href="https://www.google.com/maps/search/?api=1&query=Avedji+Bella+Bellow+Lome+Togo" target="_blank" rel="noreferrer"><MapPin size={19}/><div><small>Localisation</small>Quartier Avedji, rue Bella-Bellow<br/>Lomé, Togo</div></a><a className="contact-link" href="https://www.linkedin.com/in/essi-jasmine-kuevi-646752358" target="_blank" rel="noreferrer"><Linkedin size={19}/><div><small>LinkedIn</small>Essi Jasmine KUEVI</div><ArrowUpRight size={14}/></a><a className="contact-link" href="https://github.com/JasmineKuevi" target="_blank" rel="noreferrer"><Github size={19}/><div><small>GitHub</small>JasmineKuevi</div><ArrowUpRight size={14}/></a></div><form className="contact-form" onSubmit={prepareEmail}><div className="field"><label htmlFor="name">Votre nom</label><input id="name" name="name" autoComplete="name" required placeholder="Nom complet" maxLength={120}/></div><div className="field"><label htmlFor="email">Votre email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="vous@exemple.com"/></div><div className="field full"><label htmlFor="subject">Sujet</label><input id="subject" name="subject" required placeholder="De quoi souhaitez-vous parler ?" maxLength={180}/></div><div className="field full"><label htmlFor="message">Votre message</label><textarea id="message" name="message" required placeholder="Parlez-moi de votre projet ou de votre opportunité…" maxLength={6000}/></div><div className="field full"><Button type="submit" className="h-11 justify-self-start">Préparer mon email <Send/></Button><p className="text-[10px] leading-relaxed text-muted-foreground">L’envoi se termine dans votre application email.</p>{contactReady && <p role="status" className="flex items-start gap-2 text-xs leading-relaxed text-primary"><Check size={16} className="shrink-0"/>Votre email est préparé. Confirmez son envoi dans votre application email.</p>}</div></form></div></section>
    </main>{zoomOpen && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Aperçu agrandi de FACTIVA" onClick={() => setZoomOpen(false)}><Button variant="secondary" size="icon" className="lightbox-close" aria-label="Fermer l’aperçu" onClick={() => setZoomOpen(false)}><X/></Button><img src={"/factiva_preview.png"} alt="Interface FACTIVA en grand" onClick={e => e.stopPropagation()}/></div>}<footer className="container-wide footer-row"><p>© 2026 KUEVI Essi Jasmine — Tous droits réservés</p><a href="#accueil" className="inline-flex items-center gap-2">Retour en haut <ArrowRight size={12} className="-rotate-90"/></a></footer>
  </>;
}