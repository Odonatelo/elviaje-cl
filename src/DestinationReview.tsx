import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Save } from 'lucide-react';
import regions from './smart-regions.json';

const API = 'https://el-viaje-registro-destinos-smart.linenleaf6.chatgpt.site/api/reviews';
const STAGES = ['Descubrir', 'Reservar', 'Recorrer', 'Evaluar'];
const RATINGS = ['Muy mala', 'Mala', 'Regular', 'Buena', 'Excelente'];
const NATIONAL = 'turismoatiende@sernatur.cl';

type Review = { id: string; region: string; commune: string; stage: string; rating: number; comment: string; consent: boolean; website: string };
type SavedReview = Review & { regionName: string; communeName: string; recipient: string };

function report(review: SavedReview) {
  return [
    'A la Dirección Regional de SERNATUR · ' + review.regionName,
    '',
    'Quisiera compartir una evaluación de mi experiencia turística, registrada voluntariamente en Destinos SMART de El Viaje.',
    '',
    'Región: ' + review.regionName,
    'Comuna: ' + review.communeName + ' (CUT ' + review.commune + ')',
    'Etapa del viaje: ' + review.stage,
    'Valoración: ' + review.rating + ' de 5',
    '',
    'Mi comentario:',
    review.comment,
    '',
    'Referencia El Viaje: ' + review.id,
    '',
    'Saludos.',
  ].join('\n');
}
function mailHref(review: SavedReview, email = review.recipient) {
  return 'mailto:' + email + '?subject=' + encodeURIComponent('Propuesta de mejora turística · ' + review.communeName + ' · ' + review.regionName)
    + '&body=' + encodeURIComponent(report(review));
}
function download(review: SavedReview) {
  const url = URL.createObjectURL(new Blob([report(review)], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'evaluacion-destino-' + review.commune + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DestinationReview() {
  const [regionCode, setRegionCode] = useState('');
  const [communeCode, setCommuneCode] = useState('');
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<SavedReview | null>(null);
  const [copyMessage, setCopyMessage] = useState('');
  const request = useRef<{fingerprint: string; id: string} | null>(null);
  const region = regions.find(r => r.code === regionCode);
  const commune = region?.communes.find(c => c.code === communeCode);
  const office = region?.office;

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || saved) return;
    setError('');
    if (!region || !commune || !comment.trim()) {
      setError('Selecciona una región y una comuna y escribe tu comentario.');
      return;
    }
    const data = new FormData(event.currentTarget);
    const fields = {
      region: regionCode, commune: communeCode,
      stage: String(data.get('stage')), rating: Number(data.get('rating')),
      comment: comment.trim(), consent: data.get('consent') === 'on', website: String(data.get('website') || ''),
    };
    const fingerprint = JSON.stringify(fields);
    if (!request.current || request.current.fingerprint !== fingerprint)
      request.current = {fingerprint, id: crypto.randomUUID()};
    const payload: Review = {id: request.current.id, ...fields};
    setSaving(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(API, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload), credentials: 'omit', signal: controller.signal});
      const result = await response.json();
      if (!response.ok || result.saved !== true || result.id !== payload.id)
        throw new Error(typeof result.error === 'string' ? result.error : 'No se pudo registrar la evaluación.');
      const recipient = typeof result.recipient === 'string' && /^[a-z0-9._-]+@sernatur\.cl$/i.test(result.recipient) ? result.recipient : office?.email || NATIONAL;
      setSaved({...payload, regionName: region.name, communeName: commune.name, recipient});
    } catch (err) {
      const known = err instanceof Error && err.name !== 'AbortError' && err.name !== 'TypeError' && err.name !== 'SyntaxError';
      setError(known ? err.message : 'No pudimos confirmar el registro. Verifica tu conexión e inténtalo nuevamente. Tu comentario sigue en el formulario.');
    } finally { clearTimeout(timeout); setSaving(false); }
  }

  function reset() {
    setSaved(null); setRegionCode(''); setCommuneCode(''); setComment(''); setError(''); setCopyMessage(''); request.current = null;
  }

  return <section className="smart-width smart-section smart-review" id="evaluar">
    <div>
      <p className="smart-kicker">La voz del viajero</p>
      <h2>¿Qué mejorarías de tu destino?</h2>
      <p>Tu experiencia ayuda a identificar oportunidades de mejora en los destinos turísticos de Chile. Selecciona la región y la comuna que visitaste, evalúa tu viaje y comparte tus ideas.</p>
      <div className="smart-review-steps">
        <div><span><MapPin size={19}/></span><div><strong>Identifica tu destino</strong><small>Las 16 regiones y las 346 comunas de Chile.</small></div></div>
        <div><span><Save size={19}/></span><div><strong>Guarda tu evaluación</strong><small>El Viaje registra los aportes para analizar oportunidades de mejora.</small></div></div>
        <div><span><Mail size={19}/></span><div><strong>Compártela con SERNATUR</strong><small>Abre el correo preparado, revísalo y confirma el envío desde tu correo.</small></div></div>
      </div>
      <p className="smart-note">Esta iniciativa de El Viaje es independiente de SERNATUR. No constituye una denuncia ni un trámite oficial.</p>
    </div>
    <div className="smart-review-card">
      {saved ? <div className="smart-receipt" role="status">
        <div className="smart-confirmation"><CheckCircle2 size={32}/><div><h3>¡Evaluación guardada!</h3><p>Gracias por contribuir a mejorar {saved.communeName}.</p></div></div>
        <dl><dt>Destino</dt><dd>{saved.communeName}, {saved.regionName}</dd><dt>Valoración</dt><dd>{saved.rating} de 5 · {saved.stage}</dd><dt>Referencia</dt><dd className="smart-reference">{saved.id}</dd><dt>Correo regional</dt><dd>{saved.recipient}</dd></dl>
        <p className="smart-note">El comentario está guardado. Aún no ha sido enviado a SERNATUR.</p>
        <a className="smart-button smart-wide-button" href={mailHref(saved)}><Mail size={18}/>Abrir correo para SERNATUR</a>
        {office?.emailType === 'regional-directorio-2020' && <p className="smart-note">Correo regional de un directorio oficial de 2020; su vigencia no está confirmada. <a href={mailHref(saved, NATIONAL)}>Usar Turismo Atiende</a> si es necesario.</p>}
        <div className="smart-receipt-actions">
          <button type="button" className="smart-text-button" onClick={async () => { try { await navigator.clipboard.writeText(report(saved)); setCopyMessage('Comentario copiado.'); } catch { setCopyMessage('No fue posible copiar. Puedes descargar el texto.'); } }}>Copiar texto</button>
          <button type="button" className="smart-text-button" onClick={() => download(saved)}>Descargar texto</button>
          <button type="button" className="smart-text-button" onClick={reset}>Nueva evaluación</button>
        </div>
        {copyMessage && <small>{copyMessage}</small>}
      </div> : <form onSubmit={save}>
        <fieldset disabled={saving} className="smart-review-fields">
          <label>Región<select name="region" required value={regionCode} onChange={e => {setRegionCode(e.target.value); setCommuneCode('');}}>
            <option value="" disabled>Selecciona una región</option>
            {regions.map(r => <option key={r.code} value={r.code}>{r.name}</option>)}
          </select></label>
          <label>Comuna<select name="commune" required disabled={!region || saving} value={communeCode} onChange={e => setCommuneCode(e.target.value)}>
            <option value="" disabled>{region ? 'Selecciona una comuna' : 'Primero selecciona la región'}</option>
            {region?.communes.map(c => <option key={c.code} value={c.code}>{c.name === 'Isla de Pascua' ? 'Isla de Pascua (Rapa Nui)' : c.name}</option>)}
          </select></label>
          {office && region && <aside className="smart-office" aria-live="polite">
            <div className="smart-office-title"><MapPin size={20}/><div><strong>SERNATUR · {region.name}</strong><small>Dirección regional</small></div></div>
            <div className="smart-office-line"><MapPin size={16}/><span>{office.address}</span></div>
            <div className="smart-office-line"><Phone size={16}/><a href={'tel:' + office.phone.replace(/[^+\d]/g, '')}>{office.phone}</a></div>
            <div className="smart-office-line"><Mail size={16}/><span>{office.email}</span></div>
            <div className="smart-office-links"><a href={office.url} target="_blank" rel="noopener noreferrer">Sitio oficial regional</a><a href={office.emailSource} target="_blank" rel="noopener noreferrer">Fuente del correo</a></div>
            {office.emailType === 'regional-directorio-2020' && <small>Correo regional publicado en 2020; vigencia no confirmada. Alternativa oficial: <a href="https://www.sernatur.cl/contactanos/" target="_blank" rel="noopener noreferrer">Turismo Atiende</a>.</small>}
          </aside>}
          <label>Etapa del viaje<select name="stage" required>{STAGES.map(item => <option key={item}>{item}</option>)}</select></label>
          <label>¿Cómo fue tu experiencia?<select name="rating" required defaultValue="">
            <option value="" disabled>Elige una valoración</option>
            {RATINGS.map((label, i) => <option key={label} value={i + 1}>{i + 1} · {label}</option>)}
          </select></label>
          <label>¿Qué mejorarías?<textarea name="comment" rows={4} required maxLength={1200} value={comment} onChange={e => setComment(e.target.value)} placeholder="Cuéntanos qué ocurrió y qué cambiarías. No incluyas datos personales."/><small className="smart-character-count">{comment.length} / 1.200</small></label>
          <div className="smart-trap" aria-hidden="true"><label>No completar<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
          <label className="smart-consent"><input type="checkbox" name="consent" required/><span>Acepto que El Viaje almacene mi evaluación en su base privada para analizar oportunidades de mejora. No se solicita mi nombre ni correo electrónico.</span></label>
          {error && <div className="smart-form-error" role="alert">{error}</div>}
          <button className="smart-button smart-wide-button" disabled={saving} type="submit"><Save size={18}/>{saving ? 'Guardando evaluación…' : 'Guardar evaluación'}</button>
          <small className="smart-note smart-save-note">Después de guardar, podrás preparar el correo a SERNATUR. El Viaje no enviará mensajes en tu nombre.</small>
        </fieldset>
      </form>}
    </div>
  </section>;
}
