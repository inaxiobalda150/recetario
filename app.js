'use strict';
/* ============================================================
   Recetario — libro de recetas personal, sin conexión.
   Nombre provisional: cámbialo aquí y en manifest.webmanifest
   e index.html (title) cuando haya nombre definitivo.
   ============================================================ */
const NOMBRE_APP = 'Recetario';
const CLAVE = 'recetario_v1';

const CATEGORIAS_INICIALES = ['Postres', 'Carne', 'Pescado', 'Pasta', 'Arroces', 'Verduras', 'Pan y masas', 'Bici', 'Bebidas', 'Salsas'];

/* Recetas semilla: se entregan una sola vez por id, también en móviles que
   ya tienen datos. DB.semillasEntregadas guarda los id ya entregados: si el
   usuario edita una semilla no se pisa, y si la borra no resucita. */
const RECETAS_SEMILLA = [
{
  id: 'milhojas-2026',
  titulo: 'Milhojas de crema pastelera con chocolate y almendra',
  categoria: 'Postres',
  foto: '',
  fotoPresentacion: '',
  enlace: 'https://vm.tiktok.com/ZGdVYQfGJ/',
  raciones: '6-7 unidades',
  tiempo: '',
  ingredientes: [
    '1 masa de hojaldre',
    '4 yemas de huevo',
    '250 ml de leche entera',
    'Vaina o polvo de vainilla',
    '25 g de maicena',
    '60 g de azúcar',
    '25 g de mantequilla',
    '80 g de chocolate negro',
    'Almendra laminada',
    'Azúcar glas'
  ],
  pasos: [
    'Calienta la leche con la vainilla hasta que casi hierva. Apaga el fuego y deja infusionar 10 minutos.',
    'Bate las yemas con el azúcar y la maicena hasta que blanqueen.',
    'Vierte la leche caliente en hilo sobre las yemas, batiendo sin parar.',
    'Vuelve todo al cazo a fuego medio, removiendo siempre, hasta que espese y haga burbujas grandes. Un minuto más y fuera del fuego.',
    'Añade la mantequilla, mezcla, pasa la crema a un bol y pon film a piel, tocando la crema. Nevera mínimo 2 horas.',
    'Horno a 200 °C. Corta el hojaldre en rectángulos iguales, pincha con tenedor y espolvorea azúcar glas. Hornea entre dos bandejas 15-18 minutos, hasta que esté dorado.',
    'Deja enfriar el hojaldre del todo sobre una rejilla.',
    'Funde el chocolate y pinta una capa fina sobre cada hojaldre frío, por la cara que tocará la crema.',
    'Nevera 10 minutos para que el chocolate cuaje.',
    'Monta como mucho 1 hora antes de servir: crema generosa sobre el hojaldre, almendra laminada tostada por encima y un toque de azúcar glas.'
  ],
  notas: 'Sin fruta: variante de Nochebuena 2026. El chocolate hace de barrera para que la crema no reblandezca el hojaldre. Si se monta antes de tiempo, pierde el crujiente.',
  favorita: true,
  creada: '2026-12-24'
},
{
  id: 'salsa-brava-madrid-2026',
  titulo: 'Salsa brava al estilo de Madrid',
  categoria: 'Salsas',
  foto: '',
  fotoPresentacion: '',
  enlace: 'https://app.meallyapp.com/share/4617df19-87f3-445d-8ac1-8e899962e3a1',
  raciones: '',
  tiempo: '',
  ingredientes: [
    '2 ajos picados',
    '1 cebolla pequeña picada',
    '2 cayenas',
    '1 cdta pimentón ahumado',
    '1 cdta pimentón picante ahumado',
    '1 cda harina de trigo',
    '500 ml caldo de pollo',
    '2 cda aceite de oliva virgen extra',
    'sal'
  ],
  pasos: [
    'Sartén con aceite, sofreír los ajos; añadir cebolla y sal, sofreír 10 minutos.',
    'Cayenas y los dos pimentones, remover 30 segundos.',
    'Harina, mezclar y cocinar unos minutos; verter el caldo.',
    'Cocinar removiendo hasta hervir y espesar.',
    'Retirar las cayenas y triturar.'
  ],
  notas: 'De Las Recetas de MJ (TikTok), vía Meally. Añadida el 2026-12-24.',
  favorita: false,
  creada: '2026-12-24'
},
{
  id: 'arroz-secreto-piquillos-2026',
  titulo: 'Arroz meloso con secreto de cerdo y piquillos',
  categoria: 'Arroces',
  foto: '',
  fotoPresentacion: 'https://i.ytimg.com/vi/4TbGqLz_AhA/maxresdefault.jpg',
  enlace: 'https://youtube.com/watch?v=4TbGqLz_AhA',
  raciones: '',
  tiempo: '',
  ingredientes: [
    '500 g de secreto de cerdo',
    '12 pimientos del piquillo',
    '2 cebollas',
    '4 tomates maduros',
    '1 cucharada de pimentón dulce',
    '200 g de arroz bomba',
    '1 l de caldo de carne',
    'Aceite de oliva virgen extra',
    'Sal y pimienta'
  ],
  pasos: [
    'Cazuela amplia con poco aceite (el secreto ya aporta grasa): marcar el secreto salpimentado por todos lados. Retirar y reservar.',
    'En la misma cazuela, sofreír la cebolla picada y el tomate rallado hasta que el sofrito esté hecho.',
    'Añadir el pimentón dulce, remover, y sumar los pimientos del piquillo.',
    'Incorporar el arroz bomba y nacarar, removiendo para que se impregne del sofrito.',
    'Verter el caldo de carne caliente, devolver el secreto troceado y cocer a fuego medio, removiendo de vez en cuando, hasta que el arroz esté meloso.',
    'Apartar del fuego y reposar 5 minutos antes de servir.'
  ],
  notas: 'De Eric Lahuerta en YouTube. Añadida el 2026-12-26.',
  favorita: false,
  creada: '2026-12-26'
},
{
  id: 'crema-pastelera-canela-2026',
  titulo: 'Crema pastelera con canela',
  categoria: 'Postres',
  foto: '',
  fotoPresentacion: 'https://i.ytimg.com/vi/Atw34IhunuA/maxresdefault.jpg',
  enlace: 'https://www.youtube.com/shorts/Atw34IhunuA',
  raciones: '4 personas',
  tiempo: '',
  ingredientes: [
    '3 yemas de huevo',
    '100 g de azúcar',
    '30 g de almidón de maíz (Maizena)',
    '500 ml de leche',
    '1 rama de canela'
  ],
  pasos: [
    'Calentar la leche con la rama de canela.',
    'Mezclar el azúcar con el almidón de maíz.',
    'Incorporar las yemas y mezclar bien.',
    'Añadir la leche caliente poco a poco, batiendo sin parar.',
    'Colar la mezcla y volverla al cazo.',
    'Cocinar a fuego medio, removiendo siempre, hasta que espese.',
    'Pasar a un bol y dejar enfriar con film tocando la superficie.'
  ],
  notas: 'De Chef mspin en YouTube. Añadida el 2026-12-26. Para rellenar tartas, pasteles, profiteroles y milhojas.',
  favorita: false,
  creada: '2026-12-26'
},
{
  id: 'pantxineta-2026',
  titulo: 'Pantxineta (hojaldre relleno de crema pastelera)',
  categoria: 'Postres',
  foto: '',
  fotoPresentacion: 'https://i.ytimg.com/vi/K34pPBGWKh4/maxresdefault.jpg',
  enlace: 'https://www.youtube.com/watch?v=K34pPBGWKh4',
  raciones: '',
  tiempo: '',
  ingredientes: [
    'Leche',
    'Piel de naranja',
    'Piel de limón',
    '1 rama de canela',
    'Yemas de huevo',
    'Azúcar',
    'Maicena',
    '2 masas de hojaldre (base y cobertura)',
    'Huevo para pintar',
    'Almendras troceadas',
    'Azúcar glacé'
  ],
  pasos: [
    'Infusionar la leche con la piel de naranja, la piel de limón y la canela.',
    'Mezclar las yemas con el azúcar y la maicena y hacer la crema pastelera con la leche infusionada, removiendo hasta que espese.',
    'Extender una masa de hojaldre y cubrirla con la crema, dejando borde libre.',
    'Tapar con la segunda masa de hojaldre y sellar bien los bordes.',
    'Pintar con huevo batido y repartir la almendra troceada por encima.',
    'Hornear 30 minutos a 180 °C, hasta que esté dorada.',
    'Espolvorear azúcar glacé y servir caliente.'
  ],
  notas: 'De cocinarparalosamigos en YouTube. Añadida el 2026-12-26. En el vídeo no dan cantidades; la crema pastelera con canela del Recetario le va perfecta de relleno.',
  favorita: false,
  creada: '2026-12-26'
}
];

/* ---------- datos ---------- */
let DB = cargar();
// Entrega las semillas que falten, una sola vez por id. La categoría de la
// semilla se crea al entregarla (sin duplicar); si luego el usuario la
// renombra o la borra, no vuelve, porque la semilla ya consta entregada.
function aplicarSemillas(d) {
  if (!Array.isArray(d.semillasEntregadas)) {
    // Datos de antes de este mecanismo: el milhojas ya se entregó al
    // estrenar la app, así que consta entregado aunque ya no esté
    // (si el usuario lo borró, no debe resucitar).
    d.semillasEntregadas = ['milhojas-2026'];
  }
  for (const semilla of RECETAS_SEMILLA) {
    if (d.semillasEntregadas.includes(semilla.id)) continue;
    if (!d.recetas.some((r) => r.id === semilla.id)) {
      d.recetas.push(JSON.parse(JSON.stringify(semilla)));
    }
    if (!d.categorias.includes(semilla.categoria)) d.categorias.push(semilla.categoria);
    d.semillasEntregadas.push(semilla.id);
  }
  return d;
}
function cargar() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (crudo) {
      const d = JSON.parse(crudo);
      if (d && Array.isArray(d.recetas) && Array.isArray(d.categorias)) return aplicarSemillas(d);
    }
  } catch (e) { /* datos dañados: se empieza de cero */ }
  return aplicarSemillas({ categorias: CATEGORIAS_INICIALES.slice(), recetas: [], semillasEntregadas: [] });
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(DB)); }
  catch (e) { aviso('No cabe en el móvil: prueba con una foto más pequeña'); }
}
function nuevoId() { return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function recetaPorId(id) { return DB.recetas.find((r) => r.id === id); }

/* ---------- estado de pantalla ---------- */
let pantalla = { nombre: 'inicio' }; // inicio | detalle | editar | cocina | ajustes | categorias
let filtroCategoria = 'Todas';
let busqueda = '';
let pasoActual = 0;
let temporizador = null; // {restan, total, intervalo}
let wakeLock = null;
let promptInstalar = null;

const vista = document.getElementById('vista');
const btnAtras = document.getElementById('btnAtras');
const btnNueva = document.getElementById('btnNueva');
document.getElementById('tituloApp').textContent = NOMBRE_APP;
document.title = NOMBRE_APP;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
let avisoTimer = null;
function aviso(texto) {
  const t = document.getElementById('toast');
  t.textContent = texto;
  t.classList.remove('oculto');
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => t.classList.add('oculto'), 2600);
}

function ir(nombre, datos) {
  pararTemporizador();
  if (nombre !== 'cocina') soltarWakeLock();
  pantalla = Object.assign({ nombre }, datos || {});
  window.scrollTo(0, 0);
  pintar();
}

btnAtras.onclick = () => {
  if (pantalla.nombre === 'editar' && pantalla.id) ir('detalle', { id: pantalla.id });
  else if (pantalla.nombre === 'cocina') ir('detalle', { id: pantalla.id });
  else if (pantalla.nombre === 'categorias') ir('ajustes');
  else ir('inicio');
};
document.getElementById('btnAjustes').onclick = () => ir('ajustes');

/* ---------- portada ---------- */
const portadaEl = document.getElementById('portada');
function mostrarPortada() {
  portadaEl.classList.remove('oculto');
  document.body.classList.add('sin-scroll');
}
function abrirLibro() {
  try { sessionStorage.setItem('recetario_portada_vista', '1'); } catch (e) { /* sin sesión, se verá al reabrir */ }
  portadaEl.classList.add('oculto');
  document.body.classList.remove('sin-scroll');
}
portadaEl.onclick = abrirLibro; // tocar la portada o el botón abre el libro
document.getElementById('btnPortada').onclick = mostrarPortada;
try {
  if (!sessionStorage.getItem('recetario_portada_vista')) mostrarPortada();
} catch (e) { mostrarPortada(); }
btnNueva.onclick = () => ir('editar', { id: null });

function pintar() {
  btnAtras.classList.toggle('oculto', pantalla.nombre === 'inicio');
  btnNueva.classList.toggle('oculto', pantalla.nombre !== 'inicio');
  document.getElementById('tituloApp').textContent =
    pantalla.nombre === 'cocina' ? 'Modo cocina' :
    pantalla.nombre === 'ajustes' ? 'Ajustes' :
    pantalla.nombre === 'categorias' ? 'Categorías' :
    pantalla.nombre === 'editar' ? (pantalla.id ? 'Editar receta' : 'Nueva receta') :
    NOMBRE_APP;
  if (pantalla.nombre === 'inicio') pintarInicio();
  else if (pantalla.nombre === 'detalle') pintarDetalle(pantalla.id);
  else if (pantalla.nombre === 'editar') pintarEditar(pantalla.id);
  else if (pantalla.nombre === 'cocina') pintarCocina(pantalla.id);
  else if (pantalla.nombre === 'ajustes') pintarAjustes();
  else if (pantalla.nombre === 'categorias') pintarCategorias();
}

/* ---------- inicio ---------- */
function pintarInicio() {
  const cats = ['Todas', '★ Favoritas'].concat(DB.categorias);
  const texto = busqueda.trim().toLowerCase();
  const lista = DB.recetas.filter((r) => {
    if (filtroCategoria === '★ Favoritas' && !r.favorita) return false;
    if (filtroCategoria !== 'Todas' && filtroCategoria !== '★ Favoritas' && r.categoria !== filtroCategoria) return false;
    if (!texto) return true;
    const todo = (r.titulo + ' ' + r.categoria + ' ' + (r.ingredientes || []).join(' ')).toLowerCase();
    return todo.includes(texto);
  }).sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));

  vista.innerHTML =
    '<input class="buscador" id="buscador" type="search" placeholder="Buscar receta o ingrediente…" value="' + esc(busqueda) + '">' +
    '<div class="chips">' + cats.map((c) =>
      '<button class="chip' + (c === filtroCategoria ? ' activa' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'
    ).join('') + '</div>' +
    (lista.length ? lista.map((r) =>
      '<article class="tarjeta" data-id="' + esc(r.id) + '">' +
        ((r.foto || r.fotoPresentacion)
          ? '<img src="' + esc(r.foto || r.fotoPresentacion) + '" alt="">'
          : '<div class="sinfoto">❦</div>') +
        '<div><h3>' + (r.favorita ? '★ ' : '') + esc(r.titulo) + '</h3>' +
        '<div class="meta">' + esc(r.categoria) +
          (r.tiempo ? ' · ' + esc(r.tiempo) : '') +
          (r.raciones ? ' · ' + esc(r.raciones) : '') +
          (!r.foto && r.fotoPresentacion ? ' · <span class="marcaSugerencia">✦ foto de sugerencia</span>' : '') +
          '</div></div>' +
      '</article>').join('')
    : '<div class="vacio">Nada por aquí todavía.<br>Pulsa «＋ Nueva receta» y mete la primera.</div>');

  const b = document.getElementById('buscador');
  b.oninput = () => {
    busqueda = b.value;
    const pos = b.selectionStart;
    pintarInicio();
    const b2 = document.getElementById('buscador');
    b2.focus(); b2.setSelectionRange(pos, pos);
  };
  vista.querySelectorAll('.chip').forEach((ch) => ch.onclick = () => { filtroCategoria = ch.dataset.cat; pintarInicio(); });
  vista.querySelectorAll('.tarjeta').forEach((t) => t.onclick = () => ir('detalle', { id: t.dataset.id }));
}

/* ---------- detalle ---------- */
function pintarDetalle(id) {
  const r = recetaPorId(id);
  if (!r) { ir('inicio'); return; }
  vista.innerHTML =
    (r.foto
      ? '<figure class="foto"><img src="' + esc(r.foto) + '" alt="">' +
        (r.fotoPresentacion ? '<figcaption>Tu foto</figcaption>' : '') + '</figure>'
      : '') +
    (r.fotoPresentacion
      ? '<figure class="foto"><img src="' + esc(r.fotoPresentacion) + '" alt="">' +
        '<figcaption><span class="selloFoto">✦</span> Foto de presentación (sugerencia de cómo puede quedar)</figcaption></figure>'
      : '') +
    '<h2 class="titulo">' + esc(r.titulo) + '</h2>' +
    '<div class="metaGrande">' + esc(r.categoria) +
      (r.tiempo ? ' · ' + esc(r.tiempo) : '') +
      (r.raciones ? ' · ' + esc(r.raciones) : '') + '</div>' +
    '<div class="botones">' +
      '<button class="btn principal" id="btnCocinar">Cocinar paso a paso</button>' +
      '<button class="btn" id="btnFav">' + (r.favorita ? '★ Favorita' : '☆ Favorita') + '</button>' +
      '<button class="btn" id="btnEditar">Editar</button>' +
    '</div>' +
    '<div class="seccion">INGREDIENTES</div>' +
    '<ul class="ingredientes">' + (r.ingredientes || []).map((i) => '<li>' + esc(i) + '</li>').join('') + '</ul>' +
    '<div class="seccion">PASOS</div>' +
    '<ol class="pasos">' + (r.pasos || []).map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol>' +
    (r.notas ? '<div class="seccion">NOTAS</div><div class="notas">' + esc(r.notas) + '</div>' : '') +
    (r.enlace ? '<div class="seccion">ENLACE ORIGINAL</div><a class="enlace" href="' + esc(r.enlace) + '" target="_blank" rel="noopener">' + esc(r.enlace) + '</a>' : '') +
    '<div class="botones"><button class="btn peligro" id="btnBorrar">Borrar receta</button></div>';

  document.getElementById('btnCocinar').onclick = () => { pasoActual = 0; ir('cocina', { id }); pedirWakeLock(); };
  document.getElementById('btnFav').onclick = () => { r.favorita = !r.favorita; guardar(); pintarDetalle(id); };
  document.getElementById('btnEditar').onclick = () => ir('editar', { id });
  document.getElementById('btnBorrar').onclick = () => {
    if (!confirm('¿Borrar «' + r.titulo + '»? No se puede deshacer.')) return;
    DB.recetas = DB.recetas.filter((x) => x.id !== id);
    guardar(); aviso('Receta borrada'); ir('inicio');
  };
}

/* ---------- foto de presentación desde el enlace ---------- */
// Busca la imagen de portada (og:image y similares) en el HTML de una página.
function extraerFotoPortada(html, base) {
  const patrones = [
    /<meta[^>]+(?:property|name)\s*=\s*["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/gi,
    /<link[^>]+rel\s*=\s*["']image_src["'][^>]*>/gi
  ];
  for (const patron of patrones) {
    let m;
    while ((m = patron.exec(html)) !== null) {
      const attr = m[0].match(/(?:content|href)\s*=\s*["']([^"']+)["']/i);
      if (!attr) continue;
      const limpia = attr[1]
        .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"')
        .replace(/&#0?39;|&apos;/gi, "'").replace(/\\\//g, '/').trim();
      if (!limpia) continue;
      try { return new URL(limpia, base).href; } catch (e) { /* sigue buscando */ }
    }
  }
  return null;
}

function redimensionarImagen(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const max = 900;
      const escala = Math.min(1, max / Math.max(img.width, img.height));
      const lienzo = document.createElement('canvas');
      lienzo.width = Math.max(1, Math.round(img.width * escala));
      lienzo.height = Math.max(1, Math.round(img.height * escala));
      lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height);
      try { resolve(lienzo.toDataURL('image/jpeg', 0.82)); }
      catch (e) { reject(e); }
    };
    img.onerror = reject;
    img.src = src;
  });
}

async function fetchConLimite(url, ms) {
  const ctrl = new AbortController();
  const reloj = setTimeout(() => ctrl.abort(), ms || 20000);
  try { return await fetch(url, { signal: ctrl.signal }); }
  finally { clearTimeout(reloj); }
}

// Trae la foto de portada del enlace y la devuelve redimensionada (data URL),
// para guardarla dentro de la receta y que se vea sin conexión.
// Pasa por un proxy CORS público porque TikTok/Instagram no dejan leer su
// página desde otra web. Es el único momento en que la app usa internet.
async function traerFotoDelEnlace(enlace) {
  let url;
  try { url = new URL(enlace); } catch (e) { throw new Error('enlace-no-valido'); }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('enlace-no-valido');

  const proxy = (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u);
  const resp = await fetchConLimite(proxy(url.href));
  if (!resp.ok) throw new Error('sin-respuesta');
  const html = await resp.text();
  const fotoUrl = extraerFotoPortada(html, url.href);
  if (!fotoUrl) throw new Error('sin-foto');

  // La imagen también por el proxy: así se puede redimensionar y guardar.
  try {
    const respImg = await fetchConLimite(proxy(fotoUrl));
    if (!respImg.ok) throw new Error('sin-imagen');
    const blob = await respImg.blob();
    if (!blob.type.startsWith('image/')) throw new Error('sin-imagen');
    const objeto = URL.createObjectURL(blob);
    try { return await redimensionarImagen(objeto); }
    finally { URL.revokeObjectURL(objeto); }
  } catch (e) {
    // Último intento: cargar la imagen tal cual (puede fallar por CORS).
    return redimensionarImagen(fotoUrl);
  }
}

/* ---------- editar / nueva ---------- */
function pintarEditar(id) {
  const r = id ? recetaPorId(id) : null;
  const d = r || { titulo: '', categoria: DB.categorias[0] || 'Postres', foto: '', fotoPresentacion: '', enlace: '', raciones: '', tiempo: '', ingredientes: [], pasos: [], notas: '' };
  let fotoActual = d.foto || '';
  let fotoPresentacionActual = d.fotoPresentacion || '';

  vista.innerHTML =
    '<label class="campo">Título</label>' +
    '<input class="texto" id="fTitulo" value="' + esc(d.titulo) + '" placeholder="Nombre de la receta">' +
    '<div class="fila2"><div><label class="campo">Categoría</label>' +
      '<select id="fCategoria">' + DB.categorias.map((c) =>
        '<option' + (c === d.categoria ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></div>' +
    '<div><label class="campo">Raciones</label>' +
      '<input class="texto" id="fRaciones" value="' + esc(d.raciones) + '" placeholder="4 personas"></div></div>' +
    '<label class="campo">Tiempo</label>' +
    '<input class="texto" id="fTiempo" value="' + esc(d.tiempo) + '" placeholder="45 minutos">' +
    '<label class="campo">Enlace original (TikTok, Instagram, web…)</label>' +
    '<input class="texto" id="fEnlace" value="' + esc(d.enlace) + '" placeholder="https://…">' +
    '<div class="botones"><button class="btn ancho" id="btnTraerFoto">✦ Traer foto del enlace</button></div>' +
    '<div class="ayuda">Busca la foto de portada del enlace y la guarda como foto de presentación (sugerencia). Necesita conexión solo en ese momento; luego se ve sin conexión.</div>' +
    '<div class="estadoFoto" id="estadoFoto"></div>' +
    '<label class="campo">Foto de presentación (URL)</label>' +
    '<input class="texto" id="fFotoPresentacionUrl" placeholder="https://… (o tráela del enlace, arriba)" value="' +
      (fotoPresentacionActual.startsWith('http') ? esc(fotoPresentacionActual) : '') + '">' +
    '<div class="ayuda">La de sugerencia: cómo puede quedar el plato. En la ficha se marca como foto de presentación.</div>' +
    '<div id="previaPresentacion"></div>' +
    '<label class="campo">Tu foto del plato</label>' +
    '<input type="file" id="fFotoArchivo" accept="image/*" class="texto">' +
    '<div class="ayuda">…o pega la dirección de una foto tuya:</div>' +
    '<input class="texto" id="fFotoUrl" placeholder="https://…" value="' + (fotoActual.startsWith('http') ? esc(fotoActual) : '') + '">' +
    '<div id="fotoPrevia"></div>' +
    '<label class="campo">Ingredientes</label>' +
    '<textarea id="fIngredientes" placeholder="Uno por línea">' + esc((d.ingredientes || []).join('\n')) + '</textarea>' +
    '<div class="ayuda">Un ingrediente por línea.</div>' +
    '<label class="campo">Pasos</label>' +
    '<textarea id="fPasos" style="min-height:180px" placeholder="Un paso por línea">' + esc((d.pasos || []).join('\n')) + '</textarea>' +
    '<div class="ayuda">Un paso por línea. Si un paso dice «10 minutos», el modo cocina ofrecerá temporizador.</div>' +
    '<label class="campo">Notas</label>' +
    '<textarea id="fNotas" placeholder="Trucos, cambios, cómo salió…">' + esc(d.notas) + '</textarea>' +
    '<div class="botones"><button class="btn principal" id="btnGuardar">Guardar receta</button></div>';

  const previa = document.getElementById('fotoPrevia');
  const previaPresentacion = document.getElementById('previaPresentacion');
  const estadoFoto = document.getElementById('estadoFoto');

  function mostrarFoto() {
    previa.innerHTML = fotoActual
      ? '<img class="fotoPrevia" src="' + esc(fotoActual) + '" alt="">' +
        '<div class="botones"><button class="btn" id="btnQuitarFoto">Quitar tu foto</button></div>'
      : '';
    const quitar = document.getElementById('btnQuitarFoto');
    if (quitar) quitar.onclick = () => { fotoActual = ''; document.getElementById('fFotoUrl').value = ''; mostrarFoto(); };
  }
  function mostrarPresentacion() {
    previaPresentacion.innerHTML = fotoPresentacionActual
      ? '<img class="fotoPrevia" src="' + esc(fotoPresentacionActual) + '" alt="">' +
        '<div class="ayuda">✦ Foto de presentación (sugerencia)</div>' +
        '<div class="botones"><button class="btn" id="btnQuitarPresentacion">Quitar foto de presentación</button></div>'
      : '';
    const quitar = document.getElementById('btnQuitarPresentacion');
    if (quitar) quitar.onclick = () => {
      fotoPresentacionActual = '';
      document.getElementById('fFotoPresentacionUrl').value = '';
      mostrarPresentacion();
    };
  }
  mostrarFoto();
  mostrarPresentacion();

  document.getElementById('btnTraerFoto').onclick = async (ev) => {
    const enlace = document.getElementById('fEnlace').value.trim();
    if (!enlace) {
      estadoFoto.textContent = 'Primero pega el enlace original, justo encima.';
      estadoFoto.className = 'estadoFoto error';
      return;
    }
    const boton = ev.currentTarget;
    boton.disabled = true;
    boton.textContent = 'Buscando la foto…';
    estadoFoto.textContent = 'Leyendo la portada del enlace…';
    estadoFoto.className = 'estadoFoto';
    try {
      fotoPresentacionActual = await traerFotoDelEnlace(enlace);
      document.getElementById('fFotoPresentacionUrl').value = '';
      mostrarPresentacion();
      estadoFoto.textContent = '✦ Foto traída del enlace. Queda guardada como foto de presentación al pulsar «Guardar receta».';
    } catch (e) {
      estadoFoto.textContent = 'No he podido traer la foto de ese enlace (a veces TikTok e Instagram no la dejan leer). ' +
        'Puedes pegar una URL de foto de presentación, o subir tu foto del plato, justo debajo.';
      estadoFoto.className = 'estadoFoto error';
    } finally {
      boton.disabled = false;
      boton.textContent = '✦ Traer foto del enlace';
    }
  };

  document.getElementById('fFotoPresentacionUrl').oninput = (ev) => {
    fotoPresentacionActual = ev.target.value.trim();
    mostrarPresentacion();
  };
  document.getElementById('fFotoArchivo').onchange = async (ev) => {
    const archivo = ev.target.files[0];
    if (!archivo) return;
    const objeto = URL.createObjectURL(archivo);
    try { fotoActual = await redimensionarImagen(objeto); mostrarFoto(); }
    catch (e) { aviso('No he podido leer esa foto'); }
    finally { URL.revokeObjectURL(objeto); }
  };
  document.getElementById('fFotoUrl').oninput = (ev) => { fotoActual = ev.target.value.trim(); mostrarFoto(); };

  document.getElementById('btnGuardar').onclick = () => {
    const titulo = document.getElementById('fTitulo').value.trim();
    if (!titulo) { aviso('Ponle un título a la receta'); return; }
    const lineas = (idCampo) => document.getElementById(idCampo).value.split('\n').map((s) => s.trim()).filter(Boolean);
    const datos = {
      titulo,
      categoria: document.getElementById('fCategoria').value,
      raciones: document.getElementById('fRaciones').value.trim(),
      tiempo: document.getElementById('fTiempo').value.trim(),
      foto: fotoActual,
      fotoPresentacion: fotoPresentacionActual,
      enlace: document.getElementById('fEnlace').value.trim(),
      ingredientes: lineas('fIngredientes'),
      pasos: lineas('fPasos'),
      notas: document.getElementById('fNotas').value.trim()
    };
    if (r) {
      Object.assign(r, datos);
      guardar(); aviso('Receta guardada'); ir('detalle', { id: r.id });
    } else {
      const nueva = Object.assign({ id: nuevoId(), favorita: false, creada: new Date().toISOString().slice(0, 10) }, datos);
      DB.recetas.push(nueva);
      guardar(); aviso('Receta guardada'); ir('detalle', { id: nueva.id });
    }
  };
}

/* ---------- modo cocina ---------- */
function minutosDelPaso(texto) {
  const h = texto.match(/(\d+(?:[.,]\d+)?)\s*horas?\b/i);
  if (h) return Math.round(parseFloat(h[1].replace(',', '.')) * 60);
  const m = texto.match(/(\d+)\s*(?:min|minutos?)\b/i);
  if (m) return parseInt(m[1], 10);
  return null;
}
function pintarCocina(id) {
  const r = recetaPorId(id);
  if (!r || !r.pasos || !r.pasos.length) { aviso('Esta receta no tiene pasos'); ir('detalle', { id }); return; }
  pasoActual = Math.max(0, Math.min(pasoActual, r.pasos.length - 1));
  const paso = r.pasos[pasoActual];
  const minutos = minutosDelPaso(paso);
  const ultimo = pasoActual === r.pasos.length - 1;

  vista.innerHTML =
    '<div class="cocina">' +
    '<div class="progreso">' + esc(r.titulo) + '<br>Paso ' + (pasoActual + 1) + ' de ' + r.pasos.length + '</div>' +
    '<div class="barra"><div style="width:' + Math.round(((pasoActual + 1) / r.pasos.length) * 100) + '%"></div></div>' +
    '<div class="pasoTexto">' + esc(paso) + '</div>' +
    (minutos ? '<div class="temporizador" id="zonaTemporizador">' +
        '<button class="btn principal" id="btnTemporizador">⏱ Temporizador de ' + minutos + ' min</button></div>' : '') +
    '<details class="ingMini"><summary>Ver ingredientes</summary>' +
      (r.ingredientes || []).map(esc).join('<br>') + '</details>' +
    '<div class="navCocina">' +
      '<button id="btnAnterior"' + (pasoActual === 0 ? ' disabled' : '') + '>← Anterior</button>' +
      '<button class="siguiente" id="btnSiguiente">' + (ultimo ? 'Terminar ✓' : 'Siguiente →') + '</button>' +
    '</div></div>';

  document.getElementById('btnAnterior').onclick = () => { pasoActual--; pararTemporizador(); pintarCocina(id); };
  document.getElementById('btnSiguiente').onclick = () => {
    pararTemporizador();
    if (ultimo) { aviso('¡A comer! 🍽'); ir('detalle', { id }); }
    else { pasoActual++; pintarCocina(id); }
  };
  const bt = document.getElementById('btnTemporizador');
  if (bt) bt.onclick = () => arrancarTemporizador(minutos * 60);
}

function arrancarTemporizador(segundos) {
  pararTemporizador();
  const zona = document.getElementById('zonaTemporizador');
  if (!zona) return;
  temporizador = { restan: segundos, intervalo: null };
  function pintarReloj() {
    const m = Math.floor(temporizador.restan / 60);
    const s = temporizador.restan % 60;
    zona.innerHTML = '<div class="reloj">' + m + ':' + String(s).padStart(2, '0') + '</div>' +
      '<button class="btn" id="btnPausa">Pausar</button><button class="btn" id="btnCancelarT">Cancelar</button>';
    document.getElementById('btnCancelarT').onclick = () => { pararTemporizador(); pintarCocina(pantalla.id); };
    document.getElementById('btnPausa').onclick = (ev) => {
      if (temporizador.intervalo) { clearInterval(temporizador.intervalo); temporizador.intervalo = null; ev.target.textContent = 'Seguir'; }
      else { ev.target.textContent = 'Pausar'; tic(); }
    };
  }
  function tic() {
    temporizador.intervalo = setInterval(() => {
      temporizador.restan--;
      if (temporizador.restan <= 0) {
        pararTemporizador();
        zona.innerHTML = '<div class="reloj">¡Tiempo! 🔔</div>';
        pitar(); if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 500]);
        aviso('Temporizador terminado');
        return;
      }
      pintarReloj();
    }, 1000);
  }
  pintarReloj(); tic();
}
function pararTemporizador() {
  if (temporizador && temporizador.intervalo) clearInterval(temporizador.intervalo);
  temporizador = null;
}
function pitar() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.25, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.32);
    });
  } catch (e) { /* sin sonido, queda la vibración */ }
}
async function pedirWakeLock() {
  try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* no disponible */ }
}
function soltarWakeLock() {
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && pantalla.nombre === 'cocina') pedirWakeLock();
});

/* ---------- ajustes: instalar, copia, categorías ---------- */
function pintarAjustes() {
  vista.innerHTML =
    '<div class="seccion">APP</div>' +
    '<div class="botones"><button class="btn principal" id="btnInstalar">Instalar app</button></div>' +
    '<p class="ayuda">Si ya está instalada, este botón no hará nada. Funciona sin conexión: las recetas viven en tu móvil.</p>' +
    '<div class="seccion">CATEGORÍAS</div>' +
    '<div class="botones"><button class="btn ancho" id="btnCategorias">Editar categorías</button></div>' +
    '<div class="seccion">COPIA DE SEGURIDAD</div>' +
    '<div class="botones">' +
      '<button class="btn" id="btnExportar">Exportar copia (JSON)</button>' +
      '<button class="btn" id="btnImportar">Importar copia</button>' +
    '</div>' +
    '<input type="file" id="archivoCopia" accept="application/json,.json" class="oculto">' +
    '<p class="ayuda">Exporta de vez en cuando y guarda el archivo: si cambias de móvil, importas la copia y recuperas todo, fotos incluidas.</p>' +
    '<p class="ayuda">' + DB.recetas.length + ' recetas · ' + DB.categorias.length + ' categorías</p>';

  document.getElementById('btnCategorias').onclick = () => ir('categorias');
  document.getElementById('btnInstalar').onclick = async () => {
    if (!promptInstalar) { aviso('Usa el menú del navegador: «Añadir a pantalla de inicio»'); return; }
    promptInstalar.prompt();
    await promptInstalar.userChoice;
    promptInstalar = null;
  };
  document.getElementById('btnExportar').onclick = () => {
    const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'recetario-copia-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
    aviso('Copia exportada');
  };
  const archivo = document.getElementById('archivoCopia');
  document.getElementById('btnImportar').onclick = () => archivo.click();
  archivo.onchange = () => {
    const f = archivo.files[0];
    if (!f) return;
    f.text().then((texto) => {
      try {
        const d = JSON.parse(texto);
        if (!d || !Array.isArray(d.recetas) || !Array.isArray(d.categorias)) throw new Error('formato');
        if (!confirm('Importar ' + d.recetas.length + ' recetas sustituyendo las actuales. ¿Seguro?')) return;
        DB = aplicarSemillas(d); guardar(); filtroCategoria = 'Todas'; aviso('Copia importada'); ir('inicio');
      } catch (e) { aviso('Ese archivo no es una copia del recetario'); }
    });
  };
}

function pintarCategorias() {
  vista.innerHTML =
    DB.categorias.map((c, i) => {
      const n = DB.recetas.filter((r) => r.categoria === c).length;
      return '<div class="listaCat"><span>' + esc(c) + ' <small>(' + n + ')</small></span>' +
        '<button data-renombrar="' + i + '">✏️</button>' +
        '<button data-borrar="' + i + '">🗑</button></div>';
    }).join('') +
    '<label class="campo">Nueva categoría</label>' +
    '<input class="texto" id="nuevaCategoria" placeholder="Ej.: Arroces">' +
    '<div class="botones"><button class="btn principal" id="btnAnadirCat">Añadir categoría</button></div>';

  vista.querySelectorAll('[data-renombrar]').forEach((b) => b.onclick = () => {
    const i = +b.dataset.renombrar;
    const nuevo = prompt('Nuevo nombre para «' + DB.categorias[i] + '»:', DB.categorias[i]);
    if (!nuevo || !nuevo.trim()) return;
    const nombre = nuevo.trim();
    if (DB.categorias.includes(nombre)) { aviso('Ya existe esa categoría'); return; }
    DB.recetas.forEach((r) => { if (r.categoria === DB.categorias[i]) r.categoria = nombre; });
    if (filtroCategoria === DB.categorias[i]) filtroCategoria = nombre;
    DB.categorias[i] = nombre;
    guardar(); pintarCategorias();
  });
  vista.querySelectorAll('[data-borrar]').forEach((b) => b.onclick = () => {
    const i = +b.dataset.borrar;
    const c = DB.categorias[i];
    const n = DB.recetas.filter((r) => r.categoria === c).length;
    if (DB.categorias.length <= 1) { aviso('Tiene que quedar al menos una categoría'); return; }
    if (!confirm('¿Borrar la categoría «' + c + '»?' + (n ? ' Sus ' + n + ' recetas pasarán a «' + DB.categorias.find((x) => x !== c) + '».' : ''))) return;
    const destino = DB.categorias.find((x) => x !== c);
    DB.recetas.forEach((r) => { if (r.categoria === c) r.categoria = destino; });
    if (filtroCategoria === c) filtroCategoria = 'Todas';
    DB.categorias.splice(i, 1);
    guardar(); pintarCategorias();
  });
  document.getElementById('btnAnadirCat').onclick = () => {
    const nombre = document.getElementById('nuevaCategoria').value.trim();
    if (!nombre) return;
    if (DB.categorias.includes(nombre)) { aviso('Ya existe esa categoría'); return; }
    DB.categorias.push(nombre);
    guardar(); pintarCategorias();
  };
}

/* ---------- arranque ---------- */
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); promptInstalar = e; });
if ('serviceWorker' in navigator) {
  // Cuando un service worker nuevo toma el control, recarga una sola vez
  // para servir la versión nueva (guarda contra bucles).
  let recargando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (recargando) return;
    recargando = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js')
    .then((reg) => reg.update())
    .catch(() => {});
}
guardar(); // deja guardadas las semillas entregadas (y su registro) desde el primer arranque
pintar();
