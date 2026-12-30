import { useState, type FormEvent } from 'react';
import { MapPinned, MessageCircle } from 'lucide-react';
import './smart.css';

const journey = [
  {
    stage: 'Descubrir',
    question: '¿Qué me invita a visitar este lugar?',
    operator: 'Presenta una experiencia concreta, con su duración, dificultad y temporada.',
    destination: 'Orienta la promoción hacia fechas y rutas que la comunidad puede acoger.',
  },
  {
    stage: 'Reservar',
    question: '¿Puedo llegar a tiempo al punto de encuentro?',
    operator: 'Confirma el horario, el transporte y los requisitos de accesibilidad antes de cobrar.',
    destination: 'Coordina las frecuencias de transporte con los horarios de las actividades.',
  },
  {
    stage: 'Recorrer',
    question: '¿En qué momento perdí el rumbo?',
    operator: 'Registra los cruces confusos y ajusta las indicaciones del guía.',
    destination: 'Revisa con residentes y prestadores dónde hace falta señalética o un acceso seguro.',
  },
  {
    stage: 'Evaluar',
    question: '¿Qué recomendaría y qué cambiaría?',
    operator: 'Contrasta las evaluaciones con las reservas y prueba una mejora en la próxima salida.',
    destination: 'Revisa si la mejora funcionó y actualiza la información que publican los equipos de marketing.',
  },
];

function downloadReview(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const report = [
    'El Viaje · Evaluación del destino',
    'Lugar: ' + data.get('place'),
    'Etapa: ' + data.get('stage'),
    'Evaluación: ' + data.get('rating') + ' de 5',
    'Comentario: ' + data.get('comment'),
  ].join('\n');
  const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'evaluacion-del-destino.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function SmartDestinations({ siteHref }: { siteHref: (path: string) => string }) {
  const [stage, setStage] = useState(0);
  const active = journey[stage];
  const viewer = siteHref('/destinos-smart/mapa_calor_viewer.html');
  const contact = 'https://wa.me/56998097010?text=' + encodeURIComponent('Hola, quiero conversar sobre la gestión de mi destino turístico.');

  return <div className="smart">
    <header className="smart-width smart-nav">
      <a className="smart-brand" href={siteHref('/')}>
        <img src={siteHref('/consultoria-logo.png')} alt="" width="44" height="44" />
        <span>El Viaje<small>consultoría patrimonial en turismo</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a href={siteHref('/consultoria/')}>Consultoría</a>
        <a href={siteHref('/tourmaps/')}>Tourmaps</a>
        <a href={siteHref('/perfiles/')}>Perfiles</a>
        <a href="#mapa">Mapa de calor</a>
        <a href="#recorrido">Journey map</a>
        <a href="#evaluar">Evaluar</a>
      </nav>
      <a className="smart-button" href={contact}><MessageCircle size={17} />Conversemos</a>
    </header>
    <main>
      <section className="smart-intro" style={{ backgroundImage: 'linear-gradient(90deg,#102e27f5,#153b31d9 60%,#153b3166),url(' + siteHref('/hero-bg.jpg') + ')' }}>
        <div className="smart-width">
          <p className="smart-kicker">Consultoría El Viaje · Destinos SMART</p>
          <h1>Gestión de destinos <em>inteligentes</em></h1>
          <p>Los viajeros son cocreadores del destino. Al contar qué les ayudó a llegar, qué disfrutaron y dónde se perdieron, orientan las decisiones de operadores turísticos, municipios y equipos de promoción.</p>
          <a href="#mapa" className="smart-button"><MapPinned size={19} />Explorar el mapa de Chile</a>
        </div>
      </section>
      <section className="smart-width smart-section" id="mapa">
        <div className="smart-heading">
          <div><p className="smart-kicker">Aplicación de El Viaje</p><h2>Mapa de calor del turismo interno</h2></div>
          <a className="smart-link" href={viewer}>Abrir mapa en pantalla completa</a>
        </div>
        <p>Explora las 346 comunas de Chile. Busca por nombre o región y compara el volumen de viajes y la estacionalidad. Usa los accesos a Rapa Nui, Juan Fernández y Antártica para visitar estos territorios en el mapa.</p>
        <iframe title="Mapa interactivo de viajes con pernoctación en Chile" src={viewer} />
        <p className="smart-note">Fuente <a href="https://www.sernatur.cl/dataturismo/big-data-turismo-interno/">SERNATUR · Big Data de turismo interno</a>. Cada punto indica una ubicación de referencia y muestra el total de viajes a la comuna. Se cuentan viajes de residentes con pernoctación. Las visitas por el día y el turismo internacional quedan fuera de esta serie.</p>
      </section>
      <section id="recorrido" className="smart-journey">
        <div className="smart-width smart-section">
          <p className="smart-kicker">Journey map · Mapa de la experiencia</p>
          <h2>Un solo viaje, decisiones compartidas</h2>
          <p>La promesa de una campaña, la reserva, la llegada y el recuerdo forman una misma cadena de experiencia. Explora cómo una pregunta del viajero conecta el trabajo de cada equipo.</p>
          <div className="smart-steps" role="group" aria-label="Etapa del viaje">
            {journey.map(({ stage: label }, index) => <button key={label} aria-pressed={stage === index} onClick={() => setStage(index)}>{label}</button>)}
          </div>
          <article aria-live="polite">
            <h3>{active.question}</h3>
            <div><strong>Operador turístico</strong><p>{active.operator}</p></div>
            <div><strong>Gestión local y promoción</strong><p>{active.destination}</p></div>
          </article>
        </div>
      </section>
      <section className="smart-width smart-section smart-review" id="evaluar">
        <div>
          <p className="smart-kicker">La voz del viajero</p>
          <h2>¿Qué mejorarías de tu visita?</h2>
          <p>Usa el mapa para conocer el contexto de tu destino y evalúa un momento de tu viaje. Descarga tu comentario y compártelo con tu operador o con la oficina de turismo local.</p>
          <p className="smart-note">La evaluación se prepara en tu dispositivo. Tú decides a quién enviarla.</p>
        </div>
        <form onSubmit={downloadReview}>
          <label>Destino<input name="place" required maxLength={120} placeholder="Comuna o localidad" /></label>
          <label>Etapa del viaje<select name="stage">{journey.map(item => <option key={item.stage}>{item.stage}</option>)}</select></label>
          <label>¿Cómo fue tu experiencia?<select name="rating" required defaultValue="">
            <option value="" disabled>Elige una valoración</option>
            {['Muy mala', 'Mala', 'Regular', 'Buena', 'Excelente'].map((label, i) => <option key={label} value={i + 1}>{i + 1} · {label}</option>)}
          </select></label>
          <label>Comentario<textarea name="comment" rows={3} required maxLength={1200} placeholder="¿Qué pasó y qué cambiarías?" /></label>
          <button className="smart-button">Descargar evaluación</button>
        </form>
      </section>
    </main>
    <footer><div className="smart-width"><h2>¿Qué decisión necesita tomar tu destino?</h2>
      <p>En El Viaje diseñamos paneles y aplicaciones que conectan los datos de turismo con la experiencia de quienes visitan y habitan el territorio.</p>
      <a href={contact} className="smart-button">Hablar con la consultora</a>
    </div></footer>
  </div>;
}
