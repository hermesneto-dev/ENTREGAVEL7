import { Link } from 'react-router-dom';
import { ArrowRight, Box, Sparkles, Flower2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Home() {
  return (
    <div className="space-y-10">
      <section className="entre-hero">
        <div className="entre-hero-copy">
          <div className="entre-kicker">ENTRE · curadoria para viver melhor</div>
          <h1>Encontre espaço para o que <em>importa.</em></h1>
          <p>Uma seleção de achados para a casa, para a rotina e para os pequenos prazeres do dia. Explore com calma, escolha com intenção.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/catalogo"><Button variant="primary" size="lg">Descobrir a seleção <ArrowRight className="w-4 h-4" /></Button></Link>
            <Link to="/sobre"><Button variant="outline" size="lg">Conheça a ENTRE</Button></Link>
          </div>
        </div>
        <div className="entre-hero-art" aria-hidden="true"><div className="entre-orbit" /><span className="entre-object entre-object-main"><Box /></span><span className="entre-object entre-object-small"><Sparkles /></span><span className="entre-object entre-object-dot" /></div>
      </section>
      <section className="entre-home-grid">
        <div className="entre-section-heading"><div><h2>Um jeito mais leve de escolher</h2><p>Descobertas selecionadas para acompanhar o seu ritmo.</p></div></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card badge="01 · Descubra" title="Novos favoritos" subtitle="Uma boa surpresa a cada visita"><div className="flex items-start gap-3"><Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" /><p>Explore uma seleção diversa de produtos e encontre algo que combine com você.</p></div></Card>
          <Card badge="02 · Explore" title="Escolha sem pressa" subtitle="Ideias para todos os dias"><div className="flex items-start gap-3"><Flower2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" /><p>Use a busca e as categorias para passear pela coleção do seu próprio jeito.</p></div></Card>
          <Card badge="03 · Saiba mais" title="Cada detalhe importa" subtitle="Informação clara para decidir"><div className="flex items-start gap-3"><Box className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" /><p>Conheça preços, disponibilidade e descrições antes de escolher o seu próximo achado.</p></div></Card>
        </div>
      </section>
    </div>
  );
}
