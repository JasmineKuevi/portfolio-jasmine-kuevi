import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Braces, Database, Layers3, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/portfolio';

const layers = [
  { name: 'Interface', icon: Braces, title: 'Développement Full Stack', detail: 'Next.js · TypeScript', note: 'Des interfaces aux services métier.' },
  { name: 'API', icon: Network, title: 'Architecture Logicielle', detail: 'Laravel · FastAPI', note: 'Des services structurés, des API REST robustes.' },
  { name: 'Data', icon: Database, title: 'Big Data', detail: 'PostgreSQL', note: 'Des données organisées, une vision analytique.' },
];

export function ArchitectureVisual() {
  const [selected, setSelected] = useState(1);
  const layer = layers[selected] ?? layers[1];
  if (!layer) return null;

  const featured = projects.find(project => project.id === 'scolaris');

  return <div className="architecture-scene stack-scene reveal">
    <section className="architecture-visual" aria-label="Architecture et Data — spécialités de KUEVI Essi Jasmine">
      <div className="stack-heading"><div><span className="stack-eyebrow">MON ÉCOSYSTÈME TECHNIQUE</span><h2>Architecture <span>& Data.</span></h2></div><Layers3 size={28} aria-hidden="true"/></div>
      <div className="architecture-body">
        <div className="architecture-flow" role="group" aria-label="Couches de l’architecture">
          {layers.map((item, index) => <div className="architecture-node-wrap" key={item.name}>
            <Button variant="ghost" className="architecture-node" aria-pressed={selected === index} onClick={() => setSelected(index)} title={item.title}><item.icon size={21}/><span>{item.name}</span></Button>
            {index < layers.length - 1 && <ArrowRight className="architecture-connector" size={15} aria-hidden="true"/>}
          </div>)}
        </div>
        <div className="architecture-detail" aria-live="polite"><span className="architecture-detail-index">0{selected + 1}</span><div><h3>{layer.title}</h3><p>{layer.note}</p><span className="architecture-detail-stack">{layer.detail}</span></div></div>
        <div className="architecture-stack"><div>{['Next.js', 'TypeScript', 'Laravel', 'FastAPI', 'PostgreSQL'].map(tech => <span key={tech}>{tech}</span>)}</div></div>
      </div>
      {featured?.url && <div className="hero-featured-project"><a className="hero-project-image" href={featured.url} target="_blank" rel="noopener noreferrer" aria-label="Voir l’interface SCOLARIS"><img src="/scolaris_preview.png" alt="Tableau de bord SCOLARIS, gestion des centres de cours de soutien" width={1897} height={900}/></a><div><span className="stack-eyebrow">PROJET PHARE</span><h3>{featured.name}</h3><p>{featured.subtitle}</p><Button asChild variant="link"><a href={featured.url} target="_blank" rel="noopener noreferrer">Explorer SCOLARIS <ArrowUpRight size={14}/></a></Button></div></div>}
    </section>
    <div className="stack-credentials"><span>Master 1 Big Data</span><span>Full Stack & Architecture</span></div>
  </div>;
}