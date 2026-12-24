/* Motor del portafolio: lee js/content.js y dibuja cada sección.
   Para cambiar textos o imágenes NO hace falta editar este archivo. */
(function () {
  'use strict';
  const root = document.getElementById('portfolio');
  const query = new URLSearchParams(location.search);
  const only = query.get('only');
  const animated = [];

  /* --- Utilidades --- */
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // Marcas de texto: [[palabra]] = recuadro · {{palabra}} = color de acento · ((palabra)) = rosa · salto de línea = \n
  const rich = s => esc(s)
    .replace(/\[\[(.+?)\]\]/g, '<em class="m">$1</em>')
    .replace(/\{\{(.+?)\}\}/g, '<em class="accent">$1</em>')
    .replace(/\(\((.+?)\)\)/g, '<em class="hotc">$1</em>')
    .replace(/\n/g, '<br>');
  const lines = s => String(s).split('\n').map(l => {
    const m = l.match(/^\[\[(.+)\]\]$/);
    return m ? `<span class="mark">${esc(m[1])}</span>` : `<span>${rich(l)}</span>`;
  }).join('');
  const star = (cx, cy, R, r, n) => Array.from({ length: n * 2 }, (_, i) => {
    const a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? r : R;
    return (cx + d * Math.cos(a)).toFixed(1) + ',' + (cy + d * Math.sin(a)).toFixed(1);
  }).join(' ');
  const src = i => (i && typeof i === 'object') ? i : { src: i };
  // Cada imagen se descarga al acercarse a ella (al exportar, ?t=, se cargan todas)
  const lazy = query.has('t') ? '' : 'loading="lazy" ';
  const ph = (image, w, h, extra = '') => {
    const i = src(image), contain = i.fit === 'contain' ? ' contain' : '';
    return `<div class="ph${contain}" data-slot="${esc(i.src)}\n${Math.round(w * 2)} × ${Math.round(h * 2)} px" style="--ar:${w}/${h};${i.pos ? `--pos:${i.pos};` : ''}${i.bg ? `background:${i.bg};` : ''}${extra}"><img ${lazy}src="${esc(i.src)}" alt="${esc(i.alt || '')}"></div>`;
  };
  const burst = b => b ? `<div class="burst${b.line === false ? '' : ' line'}" data-burst style="left:${b.x / 10}rem;top:${b.y / 10}rem;--r:${b.r};--a:${b.a ?? 9}deg;${b.color ? `--b:var(${b.color});` : ''}"><svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="${star(100, 100, 98, 80, b.points || 16)}"/></svg>${b.text ? `<b>${rich(b.text)}</b>` : ''}</div>` : '';
  const bar = s => s.left || s.right ? `<div class="bar"><span>${esc(s.left)}</span><span>${esc(s.right)}</span></div>` : '';
  const meta = (m, cls = '') => `<dl class="meta${cls}">${m.map(([k, v, href]) => `<div><dt>${esc(k)}</dt><dd>${href ? `<a href="${esc(href)}">${esc(v)}</a>` : esc(v)}</dd></div>`).join('')}</dl>`;
  const stack = (imgs, w, h) => `<div class="stack" style="--w:${w / 10}rem;--hh:${h / 10}rem">${imgs.map(i => `<div class="card">${ph(i, w - 24, h - 24)}</div>`).join('')}</div>`;

  /* --- Rejillas: centro x, centro y, ancho, alto, giro (medidas de la referencia) --- */
  const GRID12 = [[218, 360, 236, 288, -3], [541, 359, 186, 286, 2], [863, 350, 296, 290, 1], [1183, 334, 300, 298, 8],
    [220, 681, 290, 290, -3], [542, 674, 290, 296, 1.6], [863, 660, 292, 292, 4.5], [1190, 668, 292, 308, 1.6],
    [217, 1003, 290, 290, 1.6], [541, 1001, 290, 288, -2], [863, 1001, 286, 292, 2.6], [1183, 990, 296, 200, 1.6]];
  const GRID16 = [[222, 350, 280, 276, -2.6], [541, 350, 280, 276, 1.8], [863, 336, 280, 276, 1.8], [1184, 324, 288, 284, 8],
    [222, 646, 280, 276, -1.8], [541, 632, 288, 278, 3], [863, 622, 288, 284, 8], [1184, 626, 288, 282, 1],
    [226, 930, 192, 292, 3], [546, 924, 194, 306, 3], [868, 922, 288, 288, 5], [1180, 938, 280, 264, -1.6],
    [222, 1238, 280, 276, -2.4], [541, 1238, 282, 276, 1.4], [863, 1224, 284, 288, 2], [1182, 1214, 290, 222, 7]];
  const PICS = {
    duo:    { x: [70, 700], w: [608, 630], h: 418 },
    four:   { x: [70, 396, 722, 1048], w: [305, 305, 305, 305], h: 580, card: 1 },
    tall:   { x: [70, 691], w: [597, 639], h: 958, top: 72 },
    trio:   { x: [70, 497, 924], w: [405, 405, 405], h: 404 },
    cards:  { x: [70, 503, 936], w: [409, 409, 409], h: 294, card: 1 },
    uneven: { x: [70, 561, 1052], w: [470, 470, 296], h: 466, card: 1 }
  };

  /* Composiciones de los módulos de proceso: [columna/ancho, desplazamiento (rem), ancho y alto de la proporción, clase] */
  const CONCEPT = [['1/span 8', 5, 830, 520, 'lg'], ['9/span 4', 13, 400, 470, ''], ['3/span 4', -4, 400, 300, ''], ['7/span 6', 5, 615, 300, 'lg']];
  const DIRECTION = [['1/span 7', 0, 720, 430, 'lg'], ['1/span 4', 0, 400, 300, ''], ['5/span 8', 0, 830, 300, 'lg']];
  const ANGLES = [['1/span 8', 4, 830, 462, 'lg'], ['9/span 4', 4, 400, 462, ''], ['1/span 5', 0, 508, 380, ''], ['6/span 7', 0, 723, 380, 'lg'],
    ['1/span 3', 0, 293, 260, ''], ['4/span 5', 0, 508, 260, ''], ['9/span 4', 0, 400, 260, '']];
  const PERSONA = [['1/span 7', 2, 723, 400, 'lg'], ['8/span 5', 2, 508, 400, '']];
  const SKETCHES = [['1/span 6', 3], ['7/span 3', 3], ['10/span 3', 11], ['1/span 3', 8], ['4/span 6', 0], ['10/span 3', 2],
    ['1/span 5', 0], ['6/span 7', 0], ['1/span 4', 5], ['5/span 5', 0], ['10/span 3', 9], ['1/span 7', 0], ['8/span 5', 4],
    ['1/span 4', 0], ['5/span 5', 0], ['10/span 3', 6]];
  const FINALS = [['bleed', 4, 1400, 640, 'lg'], ['1/span 8', 0, 830, 470, 'lg'], ['9/span 4', 0, 400, 640, ''], ['2/span 3', -17, 293, 290, ''], ['5/span 4', -17, 400, 225, ''],
    ['1/span 5', 0, 508, 430, ''], ['6/span 7', 0, 723, 430, 'lg'], ['bleed', 0, 1400, 560, 'lg']];
  // En móvil (2 columnas) una pieza pequeña sin pareja ocupa todo el ancho
  const solo = big => { let open = -1; const out = new Set(); big.forEach((b, i) => { if (b) { if (open >= 0) out.add(open); open = -1; } else open = open >= 0 ? -1 : i; }); if (open >= 0) out.add(open); return out; };
  const place = (items, L) => { const alone = solo(items.map((_, i) => L[i % L.length][4] === 'lg')); return items.map((it, i) => {
    const [c, mt, w, h, k] = L[i % L.length], im = it.image ? it : { image: it };
    return `<figure class="f ${k}${c === 'bleed' ? ' bleed' : ''}${alone.has(i) ? ' solo' : ''}" style="--c:${c === 'bleed' ? '1/-1' : c};--mt:${mt}">${ph(im.image, w, h)}${im.label || im.caption ? `<figcaption>${im.label ? `<span class="mono">${esc(im.label)}</span>` : ''}${im.caption ? `<span class="cap">${esc(im.caption)}</span>` : ''}</figcaption>` : ''}</figure>`;
  }).join(''); };
  const light = hex => { const v = parseInt(hex.slice(1), 16); return (v >> 16) * .3 + (v >> 8 & 255) * .59 + (v & 255) * .11 > 140; };
  // Dibujo completo: nunca se recorta ni se deforma
  const sketch = i => `<div class="ph sk${src(i).frame ? ' bd' : ''}" data-slot="${esc(src(i).src)}"><img src="${esc(src(i).src)}" alt="${esc(src(i).alt || '')}"></div>`;

  /* Imagen ampliable: al pulsarla se abre en el visor. full = otra imagen para el visor (por ejemplo, la ficha completa) */
  const zoom = (im, w, h, cls = '') => `<button type="button" class="zoom ${cls}" data-full="${esc(im.full || im.src)}" style="--r:${(w / h).toFixed(4)}" aria-label="Enlarge: ${esc(im.alt)}">${ph(im, w, h)}</button>`;
  const intro = s => `<div class="intro"><h2 class="head xl">${lines(s.title)}</h2>${s.body ? `<p class="body">${rich(s.body)}</p>` : `<p class="hand">${rich(s.hand)}</p>`}</div>`;
  const points = p => `<dl class="points">${p.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl>`;

  /* --- Módulos --- */
  const T = {
    cover: s => [1100, `${bar(s)}<h1 class="head">${lines(s.title)}<span class="mark" data-words="${esc(JSON.stringify(s.words))}">${esc(s.words[0])}</span></h1>
      <p class="hand hand1">${rich(s.hand)}</p><p class="body">${rich(s.body)}</p>${burst(s.burst)}${stack(s.images, 440, 510).replaceAll('loading="lazy"', 'fetchpriority="high"')}<p class="hand hand2">${rich(s.corner)}</p>`],
    marquee: s => {
      const st = `<i><svg viewBox="0 0 100 100" aria-hidden="true"><polygon fill="currentColor" points="${star(50, 50, 50, 20, 6)}"/></svg></i>`;
      const run = s.items.map(t => `<span>${esc(t)}</span>${st}`).join('');
      return [150, `<div data-marquee="${s.speed || 60}">${run}${run}${run}${run}</div>`];
    },
    about: s => [s.years ? 1370 : 1040, `${bar(s)}<div class="polaroid">${ph(s.image, 400, 532)}<p class="cap">${esc(s.caption)}</p></div><span class="tape"></span>${burst(s.burst)}
      <h2 class="head">${lines(s.title)}</h2><p class="sub">${rich(s.lead)}</p><p class="body">${rich(s.body)}</p>
      <dl class="facts">${s.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${s.years ? `<div class="years"><b>${esc(s.years.n)}</b><p class="head">${lines(s.years.text)}</p><ul>${s.years.roles.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>` : ''}`],
    stats: s => [640, `${bar(s)}<h2 class="head">${lines(s.title)}</h2><ul>${s.items.map(i => `<li><b>${esc(i.n)}</b><p class="mono">${esc(i.label)}</p><p class="hand">${esc(i.hand)}</p></li>`).join('')}</ul>`],
    grid: s => {
      const G = s.images.length > 12 ? GRID16 : GRID12, big = s.images.length > 12;
      return [big ? 1466 : 1238, `${bar(s)}<h2 class="head">${lines(s.title)}</h2><p class="hand">${esc(s.hand)}</p><div class="cells">${s.images.slice(0, 16).map((im, i) => {
        const [x, y, w, h, a] = G[i];
        return `<div class="card${big ? ' line' : ''}" data-tilt="${a}" style="--x:${x};--y:${y};--w:${w};--hh:${h};--a:${a}deg">${ph(im, w - 24, h - 24)}</div>`;
      }).join('')}</div>`, 'gridh'];
    },
    index: s => [478 + 172 * s.items.length + 100, `${bar(s)}<h2 class="head">${lines(s.title)}</h2>${burst(s.burst)}<ol>${s.items.map(i => {
      const [w, h] = i.size || [96, 116];
      return `<li><a href="#${esc(i.to)}"><span class="n">${esc(i.n)}</span><span class="t" style="--c:var(${i.color});--tw:${w / 10}rem;--th:${h / 10}rem;transform:rotate(${i.a}deg)">${ph(i.image, w, h)}</span><span class="x"><b>${rich(i.title)}</b><span>${esc(i.sub)}</span></span><span class="hand">${rich(i.hand)}</span></a></li>`;
    }).join('')}</ol>`],
    rows: s => {
      const end = 322 + s.rows.length * 87;
      return [s.skills ? 1335 : end + 90, `${bar(s)}<h2 class="head"><span>${rich(s.title)}</span></h2><ul class="tbl">${s.rows.map(([a, b, c, d]) => `<li><span class="mono">${esc(a)}</span><b>${esc(b)}</b><p>${esc(c)}</p><span class="hand hotc">${esc(d)}</span></li>`).join('')}</ul>${s.skills ? `<div class="skills"><h3 class="head">${lines(s.skills.title)}</h3><p class="mono">${rich(s.skills.tools)}</p><ul class="pills">${s.skills.pills.map(([t, c, a]) => `<li style="--c:var(${c});--a:${a}deg">${esc(t)}</li>`).join('')}</ul></div>` : ''}`];
    },
    /* Trayectoria: tarjetas del mismo tamaño */
    career: s => {
      const logo = j => `<div class="brand"><img ${lazy}src="${esc(j.logo)}" alt="${esc(j.company)} logo" style="width:${j.w / 10}rem"></div>`;
      return ['auto', `${bar(s)}<h2 class="head"><span>${rich(s.title)}</span></h2><ol class="lead">${s.lead.map(j => `<li>${logo(j)}<p class="mono">${j.period ? esc(j.period) : `<a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.url.replace('https://', ''))} ↗</a>`}</p><h3>${esc(j.role)}</h3><p>${esc(j.company)}${j.also ? ` · ${esc(j.also)}` : ''}</p></li>`).join('')}</ol>
      <div class="skills"><h3 class="head">${lines(s.skills.title)}</h3><ul class="pills">${s.skills.pills.map(([t, c, a]) => `<li style="--c:var(${c});--a:${a}deg">${esc(t)}</li>`).join('')}</ul></div>`, 'flow'];
    },
    /* Herramientas: una fila por categoría, todos los logos en la misma caja */
    tools: s => ['auto', `${bar(s)}<div class="intro"><h2 class="head">${rich(s.title)}</h2><p class="body">${rich(s.body)}</p></div>${s.groups.map(g => `<section><h3>${rich(g.title)}</h3><ul>${g.items.map(([n, f]) => `<li><span><img ${lazy}src="assets/00-global/tools/${esc(f)}.webp" alt="" width="224" height="224"></span>${esc(n)}</li>`).join('')}</ul></section>`).join('')}`, 'flow'],
    chapter: s => [980, `${bar(s)}<span class="num" aria-hidden="true">${esc(s.n)}</span><div class="lead"><h2 class="head"${s.size ? ` style="font-size:${s.size / 10}rem"` : ''}>${lines(s.title)}</h2>${s.sub ? `<p class="sub">${rich(s.sub)}</p>` : ''}<p class="body">${rich(s.body)}</p></div><p class="note"><span class="tape"></span>${rich(s.note)}</p>${s.cats ? meta(s.cats.map((c, i) => [String(i + 1).padStart(2, '0'), c]), ' cats') : meta(s.meta)}`, s.sub ? 'long' : ''],
    wide: s => [956, `${ph(s.image, 1260, 835)}<p class="cap">${esc(s.caption)}</p>`],
    framed: s => [981, `<div class="card line">${ph(s.image, 1234, 809)}</div><p class="cap">${esc(s.caption)}</p>`],
    pics: s => {
      const L = PICS[s.layout], H = { duo: 539, four: 649, tall: 1100, trio: 525, cards: 418, uneven: 589 }[s.layout];
      return [H, `<div class="cells">${s.items.map((it, i) => {
        const w = L.w[i], pad = L.card ? 30 : 0, im = ph(it.image, w - pad, L.h - pad);
        return `<figure style="--x:${L.x[i]};--w:${w};--hh:${L.h};--top:${(L.top || 0) / 10}rem">${L.card ? `<div class="card line">${im}</div>` : im}${it.caption ? `<figcaption class="cap">${esc(it.caption)}</figcaption>` : ''}</figure>`;
      }).join('')}</div>`, s.layout];
    },
    split: s => [1000, `${bar(s)}<p class="mono kick">${esc(s.kicker)}</p><h2 class="head"><span data-sync="${esc(JSON.stringify(s.steps.map(x => x.word)))}">${esc(s.steps[0].word)}</span></h2><p class="hand"><span data-sync="${esc(JSON.stringify(s.steps.map(x => x.hand)))}">${esc(s.steps[0].hand)}</span></p><p class="body">${rich(s.body)}</p>${burst(s.burst)}${stack(s.steps.map(x => x.image), 470, 660)}`],
    product: s => [960, `${bar(s)}<h2 class="head big">${lines(s.title)}</h2><p class="head lines">${lines(s.lines)}</p><p class="body">${rich(s.body)}</p><div class="obj">${s.objects.map(o => `<img data-turn src="${esc(o)}" alt="">`).join('')}</div>${burst(s.burst)}`],
    /* format: 'cinema' = pantalla grande a todo el ancho (el texto va debajo) */
    film: s => {
      const big = s.format === 'cinema', tall = s.format === 'portrait';
      return [big ? 1190 : tall ? 1090 : 700, `${bar(s)}<div class="tv"><div class="scr">${s.video ? `<video src="${esc(s.video)}" ${s.poster ? `poster="${esc(s.poster)}"` : ''}${s.alt ? ` aria-label="${esc(s.alt)}"` : ''} muted loop playsinline controls preload="${tall ? 'none' : 'metadata'}"></video>` : s.frames.map(f => ph(f, 714, 406)).join('')}</div><p class="rec"><span>● REC</span><span data-clock>00:00:00</span></p></div>
      <div class="txt"><p class="mono">${esc(s.kicker)}</p><h2 class="head">${lines(s.title)}</h2><p class="hand">${rich(s.hand)}</p><p>${rich(s.body)}</p></div>`, big ? 'cinema' : tall ? 'portrait' : ''];
    },
    spotlight: s => {
      const A = [-2, 1.8, -1], X = [277, 712, 1146], tall = s.tall !== false;
      return [tall ? 923 : 828, `${bar(s)}<h2 class="head"${s.size ? ` style="font-size:${s.size / 10}rem"` : ''}>${lines(s.title)}</h2><p class="hand">${esc(s.hand)}</p>${burst(s.burst)}<div class="cells">${s.images.map((im, i) => `<div class="card line" style="--x:${X[i]};--y:${tall ? 584 : 556};--hh:${tall ? 506 : 450};--a:${A[i]}deg">${ph(im, 379, tall ? 476 : 420)}</div>`).join('')}</div>`, 'spot'];
    },
    /* Storyboard A: rejilla de planos */
    board: s => {
      const wide = s.format !== 'vertical', cols = wide ? 3 : 4, w = wide ? 400 : 297, ih = wide ? 206 : 440, step = wide ? 322 : 556, rows = Math.ceil(s.shots.length / cols);
      return [218 + rows * step + 50, `${bar(s)}<h2 class="head">${lines(s.title)}</h2><p class="hand">${esc(s.hand)}</p><div class="cells">${s.shots.map((q, i) => shot(q, i, 70 + (i % cols) * (wide ? 430 : 321), 226 + (i / cols | 0) * step, w, ih)).join('')}</div>`];
    },
    /* Storyboard B: secuencia de 3 planos · Storyboard C: primer y último fotograma (2 planos) */
    sequence: s => {
      const two = s.shots.length === 2, w = two ? 610 : 400, ih = two ? 436 : 462, x = two ? [70, 720] : [70, 500, 930];
      const arrow = '<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M6 36 C34 22 66 24 108 30 M82 8 L111 30 L84 54"/></svg>';
      return [two ? 850 : 880, `${bar(s)}<h2 class="head">${lines(s.title)}</h2><p class="hand">${esc(s.hand)}</p><div class="cells">${s.shots.map((q, i) => shot(q, i, x[i], 236, w, ih)).join('')}${x.slice(1).map(v => `<div class="arrow" style="left:${(v - 20) / 10}rem;top:46rem">${arrow}</div>`).join('')}</div>`, 'board seq'];
    },

    /* ---- Desglose creativo: módulos de proceso (altura automática, rejilla de 12 columnas) ---- */
    /* Idea del proyecto: titular + las imágenes que la explican */
    concept: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 8">${lines(s.title)}</h2><div class="lead" style="--c:9/span 4;--mt:3"><p class="body">${rich(s.body)}</p></div>${place(s.images, CONCEPT)}</div>`, 'flow'],
    /* Dirección de arte: imagen grande anotada a mano + paleta + notas */
    direction: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 8">${lines(s.title)}</h2><div class="lead" style="--c:9/span 4;--mt:2.4"><p class="body">${rich(s.body)}</p></div></div>
      <div class="plate">${ph(s.image, 1400, 660)}<svg viewBox="0 0 1400 660" aria-hidden="true">${s.marks.map(m => `<path d="M${m.from[0]} ${m.from[1]} Q${(m.from[0] + m.to[0]) / 2 + 26} ${(m.from[1] + m.to[1]) / 2 - 22} ${m.to[0]} ${m.to[1]}"/><circle cx="${m.to[0]}" cy="${m.to[1]}" r="7"/>`).join('')}</svg>${s.marks.map(m => `<span class="hand" style="left:${m.at[0] / 10}rem;top:${m.at[1] / 10}rem">${rich(m.text)}</span>`).join('')}</div>
      <div class="g12"><ul class="chips" style="--c:1/span 12">${s.palette.map(([c, n, w]) => `<li${light(c) ? ' class="lt"' : ''} style="flex:${w || 1};--c:${c}"><span class="mono">${esc(n)}</span></li>`).join('')}</ul>${place(s.images, DIRECTION)}<dl class="points" style="--c:8/span 5;grid-row:2">${s.notes.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl></div>`, 'flow'],
    /* Ficha visual de un producto: vistas grandes y detalles */
    angles: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 8">${lines(s.title)}</h2><div class="lead" style="--c:9/span 4;--mt:2.4"><p class="body">${rich(s.body)}</p></div>${place(s.images, ANGLES)}</div>`, 'flow'],
    /* Desarrollo de personaje: retrato, dibujo de origen, expresiones, vestuario, integración */
    persona: s => ['auto', `${bar(s)}<div class="g12"><div class="por" style="--c:1/span 6">${ph(s.portrait, 615, 900)}<p class="cap">${esc(s.caption)}</p></div>
      <div class="who" style="--c:7/span 6"><h2 class="head xl">${lines(s.title)}</h2><p class="body">${rich(s.body)}</p><div class="orig"><div class="card">${sketch(s.sketch)}</div><p class="hand">${rich(s.sketchNote)}</p></div><dl class="points">${s.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl>${s.detail ? `<div class="det">${ph(s.detail, 615, 250)}</div>` : ''}</div>
      <div class="faces" style="--c:1/span 12">${s.faces.map(f => ph(f, 300, 300)).join('')}</div><p class="cap facecap" style="--c:1/span 12">${esc(s.facesNote)}</p>${place(s.images, PERSONA)}</div>`, 'flow'],
    /* Storyboard dibujado: láminas a distinta escala, sin marcos */
    sketches: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 8">${lines(s.title)}</h2><div class="lead" style="--c:9/span 4;--mt:3"><p class="body">${rich(s.body)}</p></div>${s.scenes.map((q, i) => {
      const wide = j => +SKETCHES[j % SKETCHES.length][0].split('span ')[1] > 5, [c, mt] = SKETCHES[i % SKETCHES.length], big = wide(i), alone = solo(s.scenes.map((_, j) => wide(j))).has(i);
      return `<figure class="sc${big ? ' lg' : ''}${alone ? ' solo' : ''}" style="--c:${c};--mt:${mt}">${sketch(q.image)}<figcaption><span class="hand">${String(i + 1).padStart(2, '0')}</span><b>${esc(q.title)}</b><p>${esc(q.text)}</p></figcaption></figure>`;
    }).join('')}</div>`, 'flow'],
    /* Storyboard dibujado, compacto: 4 por fila, en el orden de la lámina original */
    panels: s => ['auto', `${bar(s)}<div class="intro"><h2 class="head xl">${lines(s.title)}</h2><p class="body">${rich(s.body)}</p></div><ol class="strip">${s.scenes.map((q, i) => `<li>${sketch(q.image)}<p><span class="hand">${String(i + 1).padStart(2, '0')}</span><b>${esc(q.title)}</b></p></li>`).join('')}</ol>`, 'flow'],
    /* Selección de fotogramas: seis imágenes en un solo mosaico */
    keyframes: s => ['auto', `${bar(s)}<div class="intro"><h2 class="head xl">${lines(s.title)}</h2><p class="body">${rich(s.body)}</p></div><div class="mosaic">${s.images.map(im => ph(im, 700, 480)).join('')}</div>`, 'flow'],
    /* Del dibujo al fotograma: steps = cualquier número de etapas (dibujo, imagen generada, película) */
    match: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 8">${lines(s.title)}</h2><div class="lead" style="--c:9/span 4;--mt:2.4"><p class="body">${rich(s.body)}</p></div></div>${s.pairs.map((p, i) => `<div class="pair${i % 2 ? ' alt' : ''}"><div class="from"><p class="mono"><b>${esc(p.n)}</b> ${esc(p.title)}</p><div class="card">${sketch(p.sketch)}</div><p class="hand">${rich(p.note)}</p>${p.shot ? `<p class="mono">The shot, start to end</p><div class="run">${p.shot.map(f => ph(f, 125, 70)).join('')}</div>` : ''}</div><div class="to">${ph(p.frame, 810, 380)}</div></div>`).join('')}`, 'flow'],
    /* Lo que cambió entre el dibujo y la película */
    rewrites: s => ['auto', `${bar(s)}<div class="g12"><h2 class="head xl" style="--c:1/span 9">${lines(s.title)}</h2>${s.pairs.map((p, i) => `<figure class="rw" style="--c:${i % 2 ? '7/span 6' : '1/span 6'};--mt:${i % 2 ? 12 : i ? -5 : 0}"><div class="a">${sketch(p.sketch)}</div><div class="card line">${ph(p.frame, 420, 236)}</div><figcaption><span class="mono">${esc(p.title)}</span><p class="hand">${rich(p.note)}</p></figcaption></figure>`).join('')}</div>${s.cut ? `<div class="cut"><p class="hand">${rich(s.cut.text)}</p>${s.cut.sketches.map(sketch).join('')}</div>` : ''}`, 'flow'],
    /* Proceso contado como una frase con imágenes dentro */
    recipe: s => ['auto', `${bar(s)}<ol class="flowline">${s.steps.map((p, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')} ${esc(p.stage)}</span><span class="head">${rich(p.text)}</span>${p.images ? `<span class="thumb${p.sketch ? ' paper' : ''}" data-cycle>${p.images.map(f => ph(f, 250, 140)).join('')}</span>` : ''}</li>`).join('')}</ol>`, 'flow'],
    /* Fotogramas finales: gran formato y composiciones desiguales */
    finals: s => ['auto', `${bar(s)}<h2 class="head xl">${lines(s.title)}</h2><p class="hand">${rich(s.hand)}</p><div class="g12">${place(s.images, FINALS)}</div>`, 'flow'],

    /* ---- Caso de estudio de campaña: módulos con imágenes ampliables ---- */
    /* Tablero completo con números y su leyenda */
    research: s => ['auto', `${bar(s)}${intro(s)}<div class="wall">${zoom(s.board, 1240, 736)}${s.notes.map((n, i) => `<i class="pin" style="left:${n.at[0]}%;top:${n.at[1]}%">${i + 1}</i>`).join('')}<span class="mono hint">${esc(s.hint)}</span></div>
      <ol class="legend">${s.notes.map((n, i) => `<li><i class="pin">${i + 1}</i><div><b>${esc(n.title)}</b><p>${esc(n.text)}</p></div></li>`).join('')}</ol>${points(s.points)}`, 'flow'],
    /* Casting: boards completos en filas de la misma altura */
    casting: s => ['auto', `${bar(s)}${intro(s)}<div class="cast">${s.boards.map(b => zoom(b, b.w, b.h)).join('')}<div class="why"><p class="hand">${rich(s.hand)}</p>${points(s.points)}</div></div>`, 'flow'],
    /* Producto: fichas completas, detalles, vistas y variantes */
    dossier: s => {
      const cap = d => `<figcaption><span class="mono">${esc(d.label)}</span><span>${esc(d.text)}</span></figcaption>`;
      return ['auto', `${bar(s)}${intro(s)}<div class="sheets">${s.sheets.map(b => zoom(b, b.w, b.h)).join('')}<div class="bits">${s.details.map(d => `<figure>${zoom(d.image, 1, 1)}${cap(d)}</figure>`).join('')}</div></div>
      <figure class="views">${zoom(s.views.image, 1542, 474)}${cap(s.views)}</figure>
      <ul class="variants">${s.variants.map(v => `<li>${zoom(v.image, 400, 290)}<b>${esc(v.name)}</b><dl>${v.specs.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl></li>`).join('')}</ul>`, 'flow'];
    },
    /* Universo de campaña: tres composiciones distintas */
    night: s => ['auto', `${bar(s)}<div class="intro"><div><p class="mono">${esc(s.kicker)}</p><h2 class="head xl">${lines(s.title)}</h2></div><div><p class="hand">${rich(s.hand)}</p><p class="body">${rich(s.body)}</p></div></div><div class="set">${s.images.map(im => zoom(im, 4, 5)).join('')}</div>`, 'flow ' + s.layout],
    /* Del tablero al fotograma + secuencia de planos con sus notas */
    plan: s => ['auto', `${bar(s)}${intro(s)}<div class="answers">${s.pairs.map(p => `<figure>${zoom(p.frame, 4, 5)}<div class="card">${zoom(p.board, p.board.w, p.board.h)}</div><figcaption><span class="mono">${esc(p.label)}</span><span class="hand">${esc(p.note)}</span></figcaption></figure>`).join('')}</div>
      <h3 class="head">${esc(s.sequence.title)}</h3><ol class="shots">${s.sequence.shots.map(q => `<li>${zoom(q.image, 4, 5)}<p class="mono">${esc(q.n)} · ${esc(q.lens)}</p><b>${esc(q.title)}</b><p>${esc(q.light)}</p></li>`).join('')}</ol>`, 'flow'],
    /* Cierre: mosaicos a sangre con una imagen dominante */
    finale: s => ['auto', `${bar(s)}${intro(s)}${s.blocks.map(b => `<div class="wallset n${b.length}">${b.map(im => zoom(im, 4, 5)).join('')}</div>`).join('')}${meta(s.credits)}`, 'flow'],

    /* ---- Editorial con varias referencias ---- */
    /* Referencias originales: columnas proporcionales, misma altura, sin recorte */
    inputs: s => ['auto', `${bar(s)}${intro(s)}<div class="refs">${s.items.map(r => `<figure style="--r:${r.image.w / r.image.h}">${zoom({ ...r.image, fit: 'contain' }, r.image.w, r.image.h)}<figcaption><b>${esc(r.label)}</b><span>${esc(r.text)}</span></figcaption></figure>`).join('')}</div>`, 'flow'],
    /* Captura del workflow + video opcional + capacidades */
    nodes: s => ['auto', `${bar(s)}${intro(s)}<div class="wall">${zoom(s.board, s.board.w, s.board.h)}<span class="mono hint">${esc(s.hint)}</span></div>${s.video ? `<figure class="demo"><video src="${esc(s.video)}" ${s.poster ? `poster="${esc(s.poster)}"` : ''} muted loop playsinline controls preload="metadata"></video><figcaption class="mono">${esc(s.videoLabel)}</figcaption></figure>` : ''}<ol class="legend">${s.points.map(([k, v], i) => `<li><i class="pin">${i + 1}</i><div><b>${esc(k)}</b><p>${esc(v)}</p></div></li>`).join('')}</ol>`, 'flow'],
    /* Galería a sangre: ocho cuadrados de tres tamaños */
    results: s => ['auto', `${bar(s)}${intro(s)}<div class="sheet8">${s.images.map((im, i) => `<figure>${zoom(im, 1, 1)}<figcaption class="mono">${esc(im.label)}</figcaption></figure>`).join('')}</div>`, 'flow'],
    /* Referencia (tarjeta) sobre el resultado */
    versus: s => ['auto', `${bar(s)}${intro(s)}<div class="answers">${s.pairs.map(p => `<figure>${zoom(p.image, 1, 1)}<div class="card">${zoom({ ...p.ref, fit: 'contain' }, p.ref.w, p.ref.h)}</div><figcaption><span class="mono">${esc(p.from)}<br>→ ${esc(p.to)}</span><span class="hand">${esc(p.note)}</span></figcaption></figure>`).join('')}</div>`, 'flow'],

    contact: s => [1060, `${bar(s)}<h2 class="head">${lines(s.title)}</h2>${burst(s.burst)}${burst(s.burst2)}<p class="hand">${rich(s.hand)}</p>${meta(s.meta)}`]
  };
  const tilt = [-1.2, .8, -.5, 1.1, -.8, .6, 1, -1, .5];
  function shot(q, i, x, y, w, ih) {
    return `<figure class="shot" style="--x:${x};--y:${y};--w:${w};--ih:${ih};--ar:${w - 30}/${ih};--a:${tilt[i % 9]}deg"><span class="tape"></span>${ph(q.image, w - 30, ih)}<p class="r"><b>${esc(q.n || 'SH ' + String(i + 1).padStart(2, '0'))}</b><span>${esc(q.camera)}</span></p><figcaption class="cap">${esc(q.note)}</figcaption></figure>`;
  }

  /* --- Dibujo --- */
  window.PORTFOLIO.sections.forEach((s, i) => {
    if (s.hide || (only && only !== s.id)) return;
    const [h, html, cls] = T[s.type](s);
    const el = document.createElement('section');
    el.id = s.id;
    el.className = `s ${s.type} ${cls || ''}`;
    if (h !== 'auto') el.style.setProperty('--h', h);
    if (s.type === 'marquee') el.style.setProperty('--mq', `var(${s.color})`); else el.dataset.theme = s.theme;
    el.innerHTML = html;
    // Cada sección va dentro de una banda que lleva su fondo de borde a borde
    if (s.type === 'marquee') return root.appendChild(el);
    const band = document.createElement('div');
    band.className = 'band'; band.dataset.theme = s.theme;
    band.appendChild(el); root.appendChild(band);
  });
  document.querySelectorAll('.ph img').forEach(img => {
    const miss = () => img.parentNode.classList.add('empty');
    if (img.complete && !img.naturalWidth) miss(); else img.addEventListener('error', miss);
  });

  /* --- Escala: el lienzo (140rem) ocupa todo el ancho, hasta MAX px --- */
  const MAX = 2560, small = matchMedia('(max-width: 759px)');
  const fit = () => {
    const w = document.documentElement.clientWidth;
    const root = document.documentElement.style;
    root.fontSize = (small.matches ? w / 39 : Math.min(w, MAX) / 140) + 'px';
    root.setProperty('--g', (small.matches ? 0 : Math.max(0, (w - MAX) / 2)) + 'px');
  };
  fit(); addEventListener('resize', fit);

  /* --- Movimiento: todo depende del tiempo t (ms), así la exportación es exacta --- */
  const mod = (a, n) => ((a % n) + n) % n;
  const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const STEP = 1500, OUT = 420;
  const POSE = [[3, 0, 0], [-3.5, -1.6, 1.4], [6, 1.8, -1], [-7, -2.4, -1.8], [9, 2.6, 2]];
  document.querySelectorAll('.stack').forEach(st => {
    const c = [...st.children], n = c.length;
    animated.push([st, t => {
      const k = Math.floor(t / STEP), p = ease(Math.max(0, (t % STEP - (STEP - OUT)) / OUT));
      c.forEach((el, i) => {
        const d = mod(i - k, n), from = POSE[d % 5], to = POSE[mod(d - 1, n) % 5];
        const mix = j => from[j] + (to[j] - from[j]) * p, out = d === 0 ? Math.sin(p * Math.PI) * 26 : 0;
        el.style.zIndex = d === 0 && p > .5 ? 0 : n - d;
        el.style.transform = `translate(${mix(1) + out}rem,${mix(2)}rem) rotate(${mix(0) + out / 5}deg)`;
      });
    }]);
  });
  document.querySelectorAll('[data-sync]').forEach(el => {
    const w = JSON.parse(el.dataset.sync);
    animated.push([el, t => { const v = w[mod(Math.floor((t + OUT / 2) / STEP), w.length)]; if (el.textContent !== v) el.textContent = v; }]);
  });
  document.querySelectorAll('[data-words]').forEach(el => {
    const w = JSON.parse(el.dataset.words);
    animated.push([el, t => {
      const v = w[mod(Math.floor(t / 2500), w.length)];
      if (el.dataset.now === v) return;
      el.dataset.now = v; el.textContent = v; el.style.fontSize = '';
      const r = parseFloat(getComputedStyle(document.documentElement).fontSize), max = (small.matches ? 34 : 72) * r;
      if (el.offsetWidth > max) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * max / el.offsetWidth / r) + 'rem';
    }]);
  });
  document.querySelectorAll('[data-marquee]').forEach(el => {
    const v = +el.dataset.marquee;
    animated.push([el, t => { const r = parseFloat(document.documentElement.style.fontSize) / 10, half = el.scrollWidth / 4; el.style.transform = `translateX(${-(t / 1000 * v * r) % half}px)`; }]);
  });
  document.querySelectorAll('[data-tilt]').forEach((el, i) => {
    const a = +el.dataset.tilt;
    animated.push([el, t => { const j = [0, 1.1, -.8, .5][mod(Math.floor(t / 360) + i * 3, 4)]; el.style.setProperty('--a', (a + j) + 'deg'); }]);
  });
  document.querySelectorAll('.contact [data-burst]').forEach((el, i) => animated.push([el, t => el.style.setProperty('--a', (9 + 7 * Math.sin(t / 477.46 + i * 2)) + 'deg')]));
  document.querySelectorAll('.obj').forEach(o => {
    const im = [...o.children];
    animated.push([o, t => { const k = mod(Math.floor(t / 1500), im.length); im.forEach((e, i) => e.style.visibility = i === k ? 'visible' : 'hidden'); }]);
  });
  document.querySelectorAll('.film').forEach(f => {
    const fr = [...f.querySelectorAll('.scr .ph')], ck = f.querySelector('[data-clock]');
    const video = f.querySelector('video');
    animated.push([f, t => {
      const s = Math.floor(video ? video.currentTime : t / 1000), two = x => String(x).padStart(2, '0');
      ck.textContent = `00:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
      const k = fr.length ? mod(Math.floor(t / 1500), fr.length) : 0;
      fr.forEach((e, i) => e.style.visibility = i === k ? 'visible' : 'hidden');
    }]);
  });

  document.querySelectorAll('[data-cycle]').forEach((el, i) => {
    const im = [...el.children];
    if (im.length > 1) animated.push([el, t => { const k = mod(Math.floor(t / 700) + i, im.length); im.forEach((e, j) => e.style.visibility = j === k ? 'visible' : 'hidden'); }]);
  });

  /* --- Visor: flechas para pasar, clic para acercar, Esc para cerrar --- */
  const zooms = [...document.querySelectorAll('.zoom')];
  if (zooms.length) {
    const box = document.createElement('dialog');
    box.className = 'viewer'; box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = '<div class="pan"><img alt=""></div><p class="mono"><span data-cap></span><span data-num></span></p><button type="button" data-go="-1" aria-label="Previous image">←</button><button type="button" data-go="1" aria-label="Next image">→</button><button type="button" data-close aria-label="Close">×</button>';
    document.body.appendChild(box);
    const pan = box.firstChild, img = pan.firstChild;
    let set = [], at = 0;
    const show = n => {
      at = mod(n, set.length); box.classList.remove('in');
      img.src = set[at].dataset.full; img.alt = set[at].querySelector('img').alt;
      box.querySelector('[data-cap]').textContent = img.alt; box.querySelector('[data-num]').textContent = `${at + 1} / ${set.length}`;
    };
    zooms.forEach(b => b.addEventListener('click', () => { set = [...b.closest('.s').querySelectorAll('.zoom')]; box.classList.toggle('one', set.length < 2); show(set.indexOf(b)); box.showModal(); document.documentElement.style.overflow = 'hidden'; }));
    box.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
    box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); } });
    box.addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) show(at + +go.dataset.go);
      else if (e.target === img) {
        const r = img.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        if (box.classList.toggle('in')) { pan.scrollLeft = img.offsetWidth * x - pan.clientWidth / 2; pan.scrollTop = img.offsetHeight * y - pan.clientHeight / 2; }
      } else box.close();
    });
  }

  const seek = t => animated.forEach(a => a[1](t));
  window.PORTFOLIO_SEEK = seek;
  seek(+query.get('t') || 0);
  const still = query.has('t') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (query.has('t')) document.querySelectorAll('.s video').forEach(v => v.removeAttribute('controls')); // exportación: solo la imagen fija
  if (!still) {
    const seen = new Set();
    const io = new IntersectionObserver(es => es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)), { rootMargin: '100px' });
    document.querySelectorAll('.s').forEach(s => io.observe(s));
    // El video solo corre mientras se ve en pantalla
    const vo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .35 });
    document.querySelectorAll('.s video').forEach(v => vo.observe(v));
    // Un video con preload=none empieza a descargarse dos pantallas antes de llegar a él
    const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; near.unobserve(e.target); } }), { rootMargin: '200% 0px' });
    document.querySelectorAll('.s video[preload=none]').forEach(v => near.observe(v));
    animated.forEach(a => a[2] = a[0].closest('.s'));
    const loop = t => { animated.forEach(a => { if (seen.has(a[2])) a[1](t); }); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  document.fonts.ready.then(() => { document.querySelectorAll('[data-words]').forEach(e => delete e.dataset.now); seek(+query.get('t') || 0); document.documentElement.dataset.ready = '1'; });
})();
