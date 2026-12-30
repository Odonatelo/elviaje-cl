import { useState } from 'react';
import { Check } from 'lucide-react';
import { visitorData } from './profileData';
import './profiles.css';

const questions = [
  ['piensa', '¿Qué piensa y siente?'],
  ['ve', '¿Qué ve?'],
  ['oye', '¿Qué oye?'],
  ['dice', '¿Qué dice y hace?'],
  ['dolores', '¿Qué le dificulta el viaje?'],
  ['ganancias', '¿Qué espera encontrar?'],
] as const;
const sources = {
  arrivals: 'https://www.sernatur.cl/chile-supera-los-6-millones-de-turistas-extranjeros-en-2025-la-mejor-cifra-desde-2017-y-el-mayor-registro-pospandemia/',
  series: 'https://www.subturismo.gob.cl/estadisticas-y-estudios/estadisticas-de-la-demanda/turismo-receptivo/llegadas-de-turistas-extranjeros-al-pais/',
  us: 'https://www.sernatur.cl/wp-content/uploads/2025/10/EE.UU-Chile-Travel-Market-Report-2025.pdf',
  spain: 'https://www.sernatur.cl/wp-content/uploads/2026/05/ESPANA-Chile-Travel-Market-Report-2026.pdf',
  snow: 'https://fedetur.cl/estudio-duoc-uc-fedetur-aceski-confirma-liderazgo-de-turistas-brasilenos-y-argentinos-en-temporada-de-nieve/',
};
const evidence = [sources.us, sources.spain, sources.snow, sources.us, sources.series];
const { arquetipos, combos, paises } = visitorData;

export default function VisitorProfiles({ siteHref }: { siteHref: (path: string) => string }) {
  const [ids, setIds] = useState(['A1']);
  const profiles = arquetipos.filter(item => ids.includes(item.id));
  const match = combos.find(combo => combo.ids.length === ids.length && combo.ids.every(id => ids.includes(id)));
  const title = match?.nombre ?? (profiles.length === 1 ? profiles[0].nombre : 'Perfil combinado');
  const description = match?.texto ?? profiles.map(item => item.desc).join(' ');
  const markets = [...new Set(profiles.flatMap(item => item.mercados))];
  function toggle(id: string) {
    setIds(current => current.includes(id) ? current.filter(key => key !== id) : [...current, id]);
  }
  return <div className="smart profiles">
    <header className="smart-nav smart-width">
      <a className="smart-brand" href={siteHref('/')}>
        <img src={siteHref('/consultoria-logo.png')} width="44" height="44" alt="" />
        <span>El Viaje<small>consultoría patrimonial en turismo</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a href={siteHref('/visitantes/')}>Visitantes</a>
        <a href={siteHref('/destinos-smart/')}>Destinos SMART</a>
        <a href="#datos">Datos y fuentes</a>
      </nav>
    </header>
    <main>
      <section className="smart-width profiles-intro">
        <p className="smart-kicker">Turismo receptivo · Chile</p>
        <h1>¿Qué tipo de viajero eres?</h1>
        <p>Elige uno o más perfiles para explorar qué motiva a quienes visitan Chile y qué dificultades encuentran en el camino.</p>
        <div className="profiles-choices" role="group" aria-label="Arquetipos de viajeros">
          {arquetipos.map((item, index) => <button key={item.id} aria-pressed={ids.includes(item.id)} onClick={() => toggle(item.id)}>
            <span className="profiles-art" style={{backgroundImage: 'url(' + siteHref('/perfiles-chile.webp') + ')', backgroundPosition: index * 25 + '% center'}} />
            <span className="profiles-name">{item.nombre}{ids.includes(item.id) && <Check aria-hidden="true" size={18} />}</span>
          </button>)}
        </div>
        <div className="profiles-tools">
          <button onClick={() => setIds([])} disabled={!ids.length}>Limpiar selección</button>
          <button onClick={() => setIds(['A1','A2'])}>Ver combinación de ejemplo</button>
          <a className="smart-link" href="#empatia">Ver mapa de empatía</a>
        </div>
      </section>
      <section id="empatia" className="profiles-map">
        <div className="smart-width smart-section">
          <p className="smart-kicker">Mapa de empatía</p>
          <div aria-live="polite">
            <h2>{ids.length ? title : 'Elige un perfil para comenzar'}</h2>
            {ids.length > 0 && <p>{description}</p>}
          </div>
          {ids.length > 0 && <>
            <div className="profiles-grid">
              {questions.map(([key, label]) => <article key={key}>
                <h3>{label}</h3>
                <ul>{[...new Set(profiles.flatMap(profile => profile.emp[key]))].slice(0,6).map(value => <li key={value}>{value}</li>)}</ul>
              </article>)}
            </div>
            <p><strong>Mercados de referencia</strong> · {markets.join(', ')}.</p>
            {profiles.map(profile => <div className="profiles-evidence" key={profile.id}>
              <h3>{profile.nombre}</h3>
              <div>
                <p>{profile.perfil}</p>
                <p>{profile.dato} {profile.id === 'A1' && <a href={sources.spain}>España</a>} <a href={evidence[arquetipos.indexOf(profile)]}>{profile.id === 'A1' ? 'Estados Unidos' : 'Consultar fuente'}</a></p>
              </div>
            </div>)}
          </>}
          <p className="smart-note">Los arquetipos son hipótesis de diseño para orientar experiencias turísticas. Una persona puede combinar varias motivaciones. Las cifras corresponden a mercados o estudios específicos.</p>
        </div>
      </section>
      <section className="smart-width smart-section" id="datos">
        <p className="smart-kicker">Datos de turismo receptivo</p>
        <h2>¿De dónde vienen los visitantes?</h2>
        <div className="profiles-stats">
          <p><strong>6.004.567</strong>Llegadas en 2025 · +14,6 % frente a 2024</p>
          <p><strong>3.308.873</strong>Llegadas de enero a agosto de 2026 · −19,1 % interanual</p>
          <p><strong>10,4 noches</strong>Estadía media en el último trimestre de 2024 · US$ 586 por viaje</p>
        </div>
        <table>
          <caption>Principales mercados de origen en 2025</caption>
          <thead><tr><th>País</th><th>Llegadas</th><th>Var. 2024</th><th>Participación</th></tr></thead>
          <tbody>{paises.map(item => <tr key={item.pais}>
            <th scope="row">{item.pais}</th><td>{item.llegadas.toLocaleString('es-CL')}</td><td>{item.var}</td><td>{item.part}</td>
          </tr>)}</tbody>
        </table>
        <p className="smart-note">Las llegadas son registros de ingreso al país. Una persona puede generar más de un registro.</p>
        <h3>Fuentes del estudio</h3>
        <p>Las cifras de llegadas provienen de registros de la PDI procesados por SERNATUR y la Subsecretaría de Turismo. Los informes de mercado y la encuesta de nieve orientan los perfiles.</p>
        <ul className="profiles-sources">
          <li><a href={sources.arrivals}>SERNATUR · Llegadas de 2025</a></li>
          <li><a href={sources.series}>Subsecretaría de Turismo · Serie de llegadas</a></li>
          <li><a href="https://www.subturismo.gob.cl/wp-content/uploads/2026/11/barometro-de-turismo-octubre-2026.pdf">Barómetro de Turismo · Llegadas de enero a agosto de 2026</a></li>
          <li><a href="https://www.subturismo.gob.cl/estadisticas/">Subsecretaría de Turismo · Estadía y gasto</a></li>
          <li><a href={sources.spain}>SERNATUR · Mercado español</a></li>
          <li><a href={sources.us}>SERNATUR · Mercado estadounidense</a></li>
          <li><a href={sources.snow}>Duoc UC, FEDETUR y Aceski · Turismo de nieve 2025</a></li>
        </ul>
        <p className="smart-note">El estudio también consulta al Banco Central para las divisas por viajes, al INE para alojamiento, al SII para actividad empresarial y a la JAC para conectividad aérea.</p>
      </section>
    </main>
    <footer><div className="smart-width">
      <h2>¿Cómo recibe tu destino a estos viajeros?</h2>
      <p>Usa el mapa de empatía para decidir qué información necesita cada visitante antes de reservar y durante el recorrido.</p>
      <a className="smart-button" href={siteHref('/destinos-smart/#recorrido')}>Explorar el mapa de la experiencia</a>
    </div></footer>
  </div>;
}
