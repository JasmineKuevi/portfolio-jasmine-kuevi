import { createFileRoute, Link } from '@tanstack/react-router';
import { Printer, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { experiences, projects, skills } from '@/lib/portfolio';

export const Route = createFileRoute('/cv')({
  head: () => ({ meta: [
    { title: 'CV — KUEVI Essi Jasmine | Développeuse Full Stack' },
    { name: 'description', content: 'Curriculum vitae de KUEVI Essi Jasmine : expériences professionnelles, projets, compétences et formation en informatique et Big Data.' },
    { property: 'og:title', content: 'CV de KUEVI Essi Jasmine' },
    { property: 'og:description', content: 'Développeuse Logicielle Full Stack, étudiante en Master 1 Big Data à ESGIS Togo.' },
    { property: 'og:type', content: 'profile' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Cv,
});
function Cv() {
  return <main className="cv-page"><div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4"><Button variant="ghost" asChild><Link to="/"><ArrowLeft/>Portfolio</Link></Button><Button onClick={() => window.print()}><Printer/>Imprimer / Enregistrer en PDF</Button><p className="w-full text-xs text-muted-foreground">Choisissez « Enregistrer en PDF » dans la fenêtre d’impression pour télécharger votre CV.</p></div><h1>KUEVI Essi Jasmine</h1><p className="font-semibold text-primary">Développeuse Logicielle Full Stack · Architecture Logicielle · Web · Mobile & Big Data</p><p>Lomé, Togo · jojokuevi@gmail.com · +228 96 81 46 56<br/>github.com/JasmineKuevi · linkedin.com/in/essi-jasmine-kuevi-646752358 · Quartier Avedji, rue Bella-Bellow</p><h2>Profil</h2><p>Diplômée en Architecture des Logiciels et actuellement en Master 1 Big Data à ESGIS Togo, je conçois et développe des applications web et mobiles performantes, des API REST robustes et des solutions numériques orientées données.</p><h2>Expériences professionnelles</h2>{experiences.map(exp => <article key={exp.company}><h3>{exp.title} — {exp.company}</h3><p className="text-muted-foreground">{exp.date} · {exp.location}</p>{exp.paragraphs.map(p => <p key={p}>{p}</p>)}</article>)}<h2>Projets informatiques</h2>{projects.map(project => <article key={project.id}><h3>{project.name} — {project.subtitle}</h3><p>{project.type} · {project.date} · {project.status}</p><p>{project.description}</p><p className="text-muted-foreground">{project.stack.join(' · ')}{project.url ? ` · ${project.url}` : ''}</p></article>)}<h2>Compétences</h2>{skills.map(skill => <p key={skill.title}><strong>{skill.title} :</strong> {skill.items.join(', ')}.</p>)}<h2>Formation</h2><article><h3>Master 1 — Spécialité Big Data</h3><p>ESGIS TOGO, Lomé · Novembre 2026 – En cours</p></article><article><h3>Licence Professionnelle en Informatique — Architecture des Logiciels</h3><p>ESGIS TOGO, Lomé · 2022 – 2025<br/>Mention académique : Assez-Bien · Soutenance : Mention Très-Bien</p></article><h2>Langues</h2><p>Français : excellente maîtrise · Anglais : niveau intermédiaire, en progression</p></main>;
}