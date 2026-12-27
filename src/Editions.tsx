import { MessageCircle } from 'lucide-react';
import './editions.css';

const shop = 'https://www.tiendaelviaje.cl/';
const publications = [
  {
    title: 'Felinos de Chile',
    image: 'felinos',
    path: 'felinos-de-chile',
    copy: 'Ocho ilustraciones naturalistas, fichas biológicas y mapas de distribución para reconocer los felinos nativos de Chile.',
  },
  {
    title: 'Chile Nativo',
    image: 'chile-nativo',
    path: 'chile-nativo-la-naturaleza-de-su-evolucion-el-viaje',
    copy: 'Una guía de bolsillo para entender cómo el levantamiento de los Andes y el aislamiento geográfico influyeron en la evolución de las especies chilenas.',
  },
  {
    title: 'Hojas Nativas del Sur de Chile',
    image: 'hojas-sur',
    path: 'hojas-nativas-del-sur-de-chile-el-viaje',
    copy: 'Una guía de campo para observar la forma de las hojas y reconocer especies del bosque nativo durante una caminata.',
  },
];

export default function Editions({ siteHref }: { siteHref: (path: string) => string }) {
  const image = (name: string) => siteHref('/ediciones/' + name + '.webp');
  const contact = 'https://wa.me/56998097010?text=' + encodeURIComponent('Hola, quiero conversar sobre un proyecto editorial con El Viaje.');
  return <div className="smart editions">
    <header className="smart-width smart-nav">
      <a className="smart-brand" href={siteHref('/')}>
        <img src={siteHref('/consultoria-logo.png')} alt="" width="44" height="44" />
        <span>El Viaje<small>consultoría patrimonial en turismo</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a href={siteHref('/consultoria/')}>Consultoría</a>
        <a href="#publicaciones">Publicaciones</a>
        <a href="#asesorias">Asesorías</a>
      </nav>
      <a className="smart-button" href={contact}><MessageCircle size={17} />Conversemos</a>
    </header>
    <main>
      <section className="editions-hero">
        <div className="editions-intro">
          <p className="smart-kicker">Proyectos propios y asesorías editoriales</p>
          <h1>El Viaje <em>Ediciones</em></h1>
          <p>¿Qué especie dejó esa huella? ¿A qué árbol pertenece esta hoja? Creamos guías, libros y juegos para explorar el patrimonio natural y cultural de Chile. También acompañamos a universidades y gremios turísticos en sus proyectos editoriales.</p>
          <a className="smart-button" href="#publicaciones">Conocer las publicaciones</a>
        </div>
        <a href={shop + 'juego-memorice-chile-nativo-40-piezas-con-especies-nativas-de-la-biodiversidad-chilena'}>
          <img src={image('memorice')} fetchPriority="high" alt="Memorice Chile Nativo, juego de 40 piezas ilustradas con especies nativas, en el bosque" />
        </a>
      </section>
      <section className="smart-width smart-section" id="publicaciones">
        <p className="smart-kicker">Proyectos editoriales propios</p>
        <h2>Guías para llevar al terreno</h2>
        <div className="editions-books">
          {publications.map(book => <article key={book.image}>
            <a href={shop + book.path}>
              <img src={image(book.image)} alt={'Portada de ' + book.title} loading="lazy" width="750" height="938" />
              <h3>{book.title}</h3>
            </a>
            <p>{book.copy}</p>
            <a className="smart-link" href={shop + book.path} aria-label={'Ver ' + book.title + ' en la tienda'}>Ver en la tienda</a>
          </article>)}
        </div>
        <a className="smart-button" href={shop + 'el-viaje-ediciones'}>Explorar el catálogo completo</a>
      </section>
      <section id="asesorias">
        <div className="smart-width smart-section">
          <div>
            <p className="smart-kicker">Asesoría editorial</p>
            <h2>Del conocimiento local a la publicación</h2>
            <p>Hemos asesorado a la <strong>Universidad Austral de Chile</strong>, a la <strong>Universidad de Los Lagos</strong> y a gremios de la industria turística.</p>
            <p>Con los equipos universitarios, trabajamos en cómo acercar la investigación a nuevos lectores. Con los gremios, buscamos que los relatos de los prestadores y las comunidades ayuden a comprender un destino.</p>
            <p>Definimos el público, el hilo conductor y el formato de cada obra. Una guía de bolsillo, por ejemplo, necesita textos breves e ilustraciones que permitan identificar una especie en terreno.</p>
          </div>
          <figure>
            <a href={shop + 'hojas-nativas-de-chile-guia-de-bolsillo-estilo-pantonera-el-viaje'}>
              <img src={image('pantonera')} alt="Fichas ilustradas de Hojas Nativas de Chile abiertas en abanico" loading="lazy" width="1100" height="825" />
              <figcaption>Hojas Nativas de Chile · Guía de bolsillo en abanico</figcaption>
            </a>
          </figure>
        </div>
      </section>
    </main>
    <footer>
      <div className="smart-width">
        <h2>¿Qué quieres publicar?</h2>
        <p>Cuéntanos qué material tienes, quiénes serán sus lectores y dónde lo van a usar.</p>
        <a href={contact} className="smart-button">Conversar sobre mi proyecto</a>
      </div>
    </footer>
  </div>;
}
