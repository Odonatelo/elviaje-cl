import { MessageCircle } from 'lucide-react';
import './tourmaps.css';

const projects = [
  {
    image: 'valdivia',
    title: 'Valdivia',
    alt: 'Mapa ilustrado de Valdivia con sus ríos, barrios y guía de bolsillo',
    copy: 'Los ríos sirven de referencia para orientarse entre los barrios y descubrir la ciudad a pie.',
  },
  {
    image: 'san-pedro',
    title: 'Ruta del río San Pedro',
    alt: 'Mapa de la ruta del río San Pedro con ilustraciones del paisaje y sus paradas',
    copy: 'El curso del río une las paradas del recorrido y ayuda a reconocer los paisajes que se atraviesan.',
  },
  {
    image: 'mejillones',
    title: 'Mejillones',
    alt: 'Guía desplegable de Mejillones con ilustraciones de fauna marina y costera',
    copy: 'Las ilustraciones de la fauna marina invitan a observar la costa y a conocer la cultura de mar de la comuna.',
  },
];

export default function Tourmaps({ siteHref }: { siteHref: (path: string) => string }) {
  const image = (name: string) => siteHref('/tourmaps/' + name + '.webp');
  const contact = 'https://wa.me/56998097010?text=' + encodeURIComponent('Hola, quiero conversar sobre un mapa turístico y la promoción de mi destino.');
  return <div className="smart tourmaps">
    <header className="smart-width smart-nav">
      <a className="smart-brand" href={siteHref('/')}>
        <img src={siteHref('/consultoria-logo.png')} alt="" width="44" height="44" />
        <span>El Viaje<small>consultoría patrimonial en turismo</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a href={siteHref('/consultoria/')}>Consultoría</a>
        <a href={siteHref('/destinos-smart/')}>Destinos SMART</a>
        <a href={siteHref('/ediciones/')}>Ediciones</a>
        <a href="#proyectos">Proyectos</a>
      </nav>
      <a className="smart-button" href={contact}><MessageCircle size={17} />Conversemos</a>
    </header>
    <main>
      <section className="tour-hero">
        <div className="tour-lead">
          <a href="https://tourmaps.cl/" className="tour-logo">
            <img src={image('logo')} alt="Tourmaps · mapas turísticos" width="1068" height="301" />
          </a>
          <h1>Colaboración con expertos en <em>mapas turísticos</em> y marketing de destinos</h1>
          <p>El Viaje y Tourmaps trabajamos con las comunidades para que cada mapa cuente una historia del lugar y ayude al viajero a elegir su recorrido.</p>
          <a className="smart-button" href="#proyectos">Explorar los mapas</a>
        </div>
        <img className="tour-cover" src={image('reloncavi')} width="1280" height="896" fetchPriority="high"
          alt="Mapa ilustrado del seno de Reloncaví en un comedor de madera" />
      </section>
      <section className="smart-width smart-section" id="proyectos">
        <p className="smart-kicker">Proyectos de Tourmaps</p>
        <h2>Tres maneras de recorrer un territorio</h2>
        <div className="tour-gallery">
          {projects.map(project => <article key={project.image}>
            <a href={image(project.image)} aria-label={'Ampliar el mapa de ' + project.title}>
              <img src={image(project.image)} alt={project.alt} loading="lazy" />
            </a>
            <h3>{project.title}</h3>
            <p>{project.copy}</p>
          </article>)}
        </div>
        <a className="smart-link" href="https://tourmaps.cl/">Conocer más proyectos de Tourmaps</a>
      </section>
      <section className="tour-method">
        <div className="smart-width smart-section">
          <img src={image('costanera')} alt="Visitantes consultando un mapa en la costanera de Puerto Montt" loading="lazy" width="1050" height="1050" />
          <div>
            <p className="smart-kicker">Del territorio a la experiencia</p>
            <h2>Un mismo relato desde la campaña hasta el recorrido</h2>
            <p>En El Viaje escuchamos a los habitantes y a los operadores turísticos. Con ellos elegimos qué historias contar y qué lugares visitar. Tourmaps convierte ese relato en mapas ilustrados, guías y señalética interpretativa.</p>
            <p>Probamos el recorrido en terreno y ajustamos las indicaciones con los visitantes. El plan de medios conecta la promoción del destino con lo que cada persona encuentra al llegar.</p>
            <a href="https://tourmaps.cl/18223-2/" className="smart-link">Conocer la metodología de Tourmaps</a>
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div className="smart-width">
        <h2>¿Qué historia quieres contar de tu destino?</h2>
        <p>Conversemos sobre el circuito, sus visitantes y los medios que pueden acompañarlos.</p>
        <a className="smart-button" href={contact}>Hablar con El Viaje</a>
        <p className="tour-credit">Imágenes y cartografía de <a href="https://tourmaps.cl/">Tourmaps Chile</a>.</p>
      </div>
    </footer>
  </div>;
}
