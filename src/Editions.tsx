import { MessageCircle } from 'lucide-react';
import './editions.css';

const shop = 'https://www.tiendaelviaje.cl/';
const memorice = shop + 'juego-memorice-chile-nativo-40-piezas-con-especies-nativas-de-la-biodiversidad-chilena';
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
  const palenaMap = siteHref('/ediciones/manos-patagonicas-2021.jpg');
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
        <a href="#palena">Mapa de Palena</a>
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
          <a className="smart-link editions-shop-link" href={memorice}>Ver Memorice Chile Nativo en la tienda</a>
        </div>
        <a href={memorice}>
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
              <figcaption>Hojas Nativas de Chile · Ver la guía en abanico en la tienda</figcaption>
            </a>
          </figure>
        </div>
      </section>
      <section id="palena" className="smart-width smart-section" aria-labelledby="palena-title">
        <div>
          <p className="smart-kicker">Provincia de Palena · 2021</p>
          <h2 id="palena-title">Manos de la Patagonia Chilena</h2>
          <p>El Viaje produjo este mapa ilustrado para un proyecto que el <a className="smart-link" href="https://www.economicas.uach.cl/instituto-de-turismo/">Instituto de Turismo de la Universidad Austral de Chile</a> desarrolló para la cooperativa <strong>Manos Patagónicas</strong>.</p>
          <p>Entre Futaleufú y Palena, cinco puntos del mapa invitan a conocer a productores locales. El viajero puede ubicar sus talleres, huertos y cervecerías junto a las rutas, los ríos y los servicios del territorio.</p>
          <a className="smart-button" href={palenaMap}>Ver el mapa a tamaño completo</a>
          <p className="smart-note">Producción de Juan Castaing. Diseño y diagramación de Carolina Jorquera. Ilustraciones de Delia Sepúlveda y Elvis Salazar.</p>
        </div>
        <figure>
          <a href={palenaMap}>
            <img src={palenaMap} alt="Mapa ilustrado Manos de la Patagonia Chilena, con rutas y cinco emprendimientos de Futaleufú y Palena" loading="lazy" width="896" height="1280" />
          </a>
          <figcaption>Futaleufú y Palena · Cooperativa Manos Patagónicas</figcaption>
        </figure>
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
