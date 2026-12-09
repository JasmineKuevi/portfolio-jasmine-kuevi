import { useState } from 'react';
import { ArrowRight, Braces, Database, Layers3, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';

const layers = [
  { name: 'Interface', icon: Braces, title: 'Développement Full Stack', detail: 'Next.js · TypeScript', note: 'Des interfaces aux services métier.' },
  { name: 'API', icon: Network, title: 'Architecture Logicielle', detail: 'Laravel · FastAPI', note: 'Des services structurés, des API REST robustes.' },
  { name: 'Data', icon: Database, title: 'Big Data', detail: 'PostgreSQL', note: 'Des données organisées, une vision analytique.' },
];

export function ArchitectureVisual() {
  const [selected, setSelected] = useState(1);
  const layer = layers[selected] ?? layers[1];
  if (!layer) return null;

  return <div className="portrait-scene architecture-scene reveal">
    <div className="portrait-halo" aria-hidden="true"/>
    <section className="architecture-visual" aria-label="Architecture et Data — spécialités de KUEVI Essi Jasmine">
      <div className="architecture-toolbar"><span className="architecture-window-dots" aria-hidden="true"><i/><i/><i/></span><span>jasmine / workspace</span><Layers3 size={14}/></div>
      <div className="architecture-cover">
        <div className="architecture-kicker"><span>INGÉNIERIE LOGICIELLE</span><span>01 / JK</span></div>
        <h2>Architecture<span>& Data<span className="architecture-period">.</span></span></h2>
        <div className="architecture-signature"><span>KUEVI Essi Jasmine</span><Braces size={22}/></div>
      </div>
      <div className="architecture-body">
        <div className="architecture-section-label"><span>DE L’INTERFACE À LA DONNÉE</span><span className="architecture-line"/></div>
        <div className="architecture-flow" role="group" aria-label="Couches de l’architecture">
          {layers.map((item, index) => <div className="architecture-node-wrap" key={item.name}>
            <Button variant="ghost" className="architecture-node" aria-pressed={selected === index} onClick={() => setSelected(index)} title={item.title}><item.icon size={21}/><span>{item.name}</span></Button>
            {index < layers.length - 1 && <ArrowRight className="architecture-connector" size={15} aria-hidden="true"/>}
          </div>)}
        </div>
        <div className="architecture-detail" aria-live="polite"><span className="architecture-detail-index">0{selected + 1}</span><div><h3>{layer.title}</h3><p>{layer.note}</p><span className="architecture-detail-stack">{layer.detail}</span></div></div>
        <div className="architecture-stack"><span className="architecture-section-label">STACK PRINCIPALE</span><div>{['Next.js', 'TypeScript', 'Laravel', 'FastAPI', 'PostgreSQL'].map(tech => <span key={tech}>{tech}</span>)}</div></div>
      </div>
      <div className="architecture-bottom"><span>CONCEVOIR. DÉVELOPPER. ANALYSER.</span><span aria-hidden="true">↗</span></div>
    </section>
    <div className="glass-card top-left"><span aria-hidden="true">🎓</span> Master 1 Big Data</div>
    <div className="glass-card bottom-right"><span aria-hidden="true">💻</span> Full Stack & Architecture</div>
  </div>;
}