/* ==========================================================================
   CONTENIDO DEL PORTAFOLIO. Este es el único archivo que hay que editar.

   - Cada bloque { type: ... } es una sección, en el orden en que aparece.
   - Texto entre comillas `así`. Un salto de línea en el texto es un salto en el diseño.
   - [[palabra]] = recuadro de color · {{palabra}} = azul · ((palabra)) = rosa
   - Imágenes: ruta dentro de assets/. Si el archivo no existe, aparece un
     marcador con el nombre y el tamaño recomendado.
     Para elegir el encuadre: { src: 'ruta.jpg', pos: '50% 20%' } (horizontal, vertical).
     Para verla completa sin recorte: { src: 'ruta.jpg', fit: 'contain' }
     Con fit puedes añadir el color de fondo:  bg: '#ebe5da'
   - hide: true  oculta una sección sin borrarla.
   - Los textos entre [CORCHETES] son datos pendientes de Joseph.
   ========================================================================== */
const G = 'assets/00-global/', P1 = 'assets/01-pagurai/', CF = P1 + 'frames/', SB = P1 + 'storyboard/scene-', P2 = 'assets/02-pagureo/', P3 = 'assets/03-jeffrey/', JB = P3 + 'boards/', JN = P3 + 'nights/', JF = P3 + 'final/', P4 = 'assets/04-colchones/', AR = 'assets/05-archive/';

window.PORTFOLIO = { sections: [

  /* ===================== APERTURA ===================== */
  { id: 'cover', type: 'cover', theme: 'night',
    left: 'Joseph Arce · Portfolio 2027', right: 'AI Creative Director',
    title: `Machines\ndream.`,
    words: ['I direct.', 'I edit.', 'I say no.'],
    hand: `(someone has to pick the take)`,
    body: `I'm Joseph Arce. I direct product campaigns, storyboards\nand films made with AI, from first reference to final frame.`,
    images: [P1 + 'duo-02.jpg', P2 + 'poster-01.jpg', P3 + 'intermission-02.jpg', P2 + 'stack-01.jpg', P3 + 'vintage-02.jpg'],
    burst: { x: 1268, y: 206, r: 98, a: -20, line: false, color: '--p-pink', text: `2027` },
    corner: `← four projects. keep scrolling.` },

  { id: 'marquee-1', type: 'marquee', color: '--p-blue', speed: 60,
    items: ['Art direction', 'Storyboards', 'AI film', 'Product campaigns'] },

  { id: 'about', type: 'about', theme: 'paper', left: 'Who is this guy?', right: 'About',
    image: { src: G + 'portrait.jpg', pos: '42% 50%', alt: 'Portrait of Joseph Arce' }, caption: 'the human in the loop',
    burst: { x: 499, y: 820, r: 100, a: 9, text: `Taste\nis not\na prompt` },
    title: `Hey, it's\n[[Joseph.]]`,
    lead: `I turn briefs into worlds.\n((AI just builds them faster.))`,
    body: `I start where any director starts: references, a character, a product and a reason to look. Then I board it, generate it, throw most of it away and finish what is left. The tools are new. The job isn't.`,
    facts: [['Role', 'AI Creative Director'], ['Studio', 'Creative Director & Partner, Pagurai'], ['Focus', 'E-commerce, product and campaign film']] },

  { id: 'receipts', type: 'stats', theme: 'night', left: 'What is inside', right: 'Counted, not estimated',
    title: 'The count.',
    items: [
      { n: '04', label: 'Projects in this portfolio', hand: 'you are about to see all of them' },
      { n: '03', label: 'Campaign nights for Jeffrey Levinson', hand: 'one bag per night' },
      { n: '30', label: 'Base frames for Pagureo 2026', hand: 'two campaigns, one sofa' },
      { n: '01', label: 'Person making the final call', hand: 'hi again' } ] },

  { id: 'greatest-hits', type: 'grid', theme: 'night', left: '', right: '',
    title: 'First looks', hand: 'what was left after the edit',
    images: [P2 + 'poster-01.jpg', P3 + 'detail-02.jpg', { src: P1 + 'look-02.jpg', pos: '50% 12%' }, P1 + 'board-02.jpg',
      { src: P3 + 'vintage-02.jpg', pos: '50% 55%' }, { src: P2 + 'stack-02.jpg', pos: '50% 62%' }, P3 + 'detail-03.jpg', { src: P2 + 'look-02.jpg', pos: '40% 55%' },
      P2 + 'board-04.jpg', { src: P3 + 'between-01.jpg', pos: '50% 40%' }, { src: P4 + 'uneven-01.jpg', pos: '60% 40%' }, P1 + 'board-04.jpg'] },

  { id: 'contents', type: 'index', theme: 'paper', left: 'Contents', right: 'Four projects',
    title: `Pick a\n[[project]]`,
    burst: { x: 1226, y: 308, r: 104, a: 9, color: '--p-pink', text: `Or take\nall four` },
    items: [
      { n: '01', to: 'pagurai', color: '--p-blue', a: -4, size: [132, 92], image: P1 + 'board-02.jpg', title: 'Pagurai', sub: 'AI creative direction & content production', hand: `the studio as its own client` },
      { n: '02', to: 'pagureo', color: '--p-pink', a: 4, image: P2 + 'stack-01.jpg', title: 'Pagureo', sub: 'E-commerce creative direction & advertising', hand: `a sofa with opinions` },
      { n: '03', to: 'jeffrey', color: '--p-indigo', a: -4, image: P3 + 'detail-01.jpg', title: `Jeffrey\nLevinson`, sub: 'Three Nights campaign', hand: `one bag, one night, no speech` },
      { n: '04', to: 'colchones', color: '--p-cobalt', a: 4, image: P4 + 'uneven-02.jpg', title: 'Colchones', sub: 'Product creative direction & commercial content', hand: `making "flat" interesting` } ] },

  { id: 'road', type: 'career', theme: 'night', left: 'Professional experience', right: '2020 → 2025',
    title: 'How I {{got}} here',
    /* w: ancho del logo en píxeles del lienzo. lead = tarjetas principales · also = trayectoria anterior */
    lead: [
      { logo: G + 'companies/market-better.webp', w: 158, company: 'Market Better', role: `GTM & AI Automation Specialist`, also: 'Growth Tech', period: '2025' },
      { logo: G + 'companies/pareto-talent.webp', w: 200, company: 'Pareto Talent', role: 'Project Manager', period: 'May 2024 – Oct 2025' },
      { logo: G + 'companies/pantelope.webp', w: 262, company: 'Pantelope', role: 'AI Automation Specialist', period: 'Aug 2023 – Jul 2025' } ],
    also: [
      { logo: G + 'companies/utb-logistics.svg', w: 168, company: 'USA Truck Brokers', role: 'Freight Broker & B2B Lead Generator', period: 'Feb – Jun 2023' },
      { logo: G + 'companies/ch-robinson.svg', w: 168, company: 'C.H. Robinson', role: 'Freight Broker', period: 'Feb 2020 – Dec 2022' } ],
    skills: { title: `Things I'm\n((weirdly))\npicky about`,
      pills: [['Creative direction', '--p-blue', -2], ['Storyboards', '--p-paper', 1.5], ['Casting AI characters', '--p-pink', -1], ['Moodboards', '--p-indigo', 2], ['Product imagery', '--p-paper', -1.5], ['Campaign concepts', '--p-blue', 1], ['Light and lens', '--p-indigo', -2], ['The edit', '--p-pink', 2]] } },

  /* Cada herramienta: [nombre, archivo en assets/00-global/tools/ sin .webp] */
  { id: 'tools', type: 'tools', theme: 'paper', left: 'Tools & technologies', right: 'Design · AI · Code · Automation',
    title: `The [[toolkit]]`,
    body: `Images are one part of the job. The rest is design, code and the workflows that hold it together.`,
    groups: [
      { title: `Creative design & \npost-production`, items: [['Photoshop', 'photoshop'], ['Illustrator', 'illustrator'], ['After Effects', 'after-effects'], ['CapCut', 'capcut'], ['Figma', 'figma']] },
      { title: `Generative AI & \nvisual production`, items: [['Magnific', 'magnific'], ['ComfyUI', 'comfyui'], ['Higgsfield', 'higgsfield'], ['Kling AI', 'kling'], ['Dreamina', 'dreamina'], ['Seedance', 'seedance'], ['fal', 'fal']] },
      { title: `Development & \ndeployment`, items: [['Vercel', 'vercel'], ['GitHub', 'github'], ['Claude Code', 'claude-code'], ['Codex', 'codex'], ['Antigravity', 'antigravity']] },
      { title: `AI automation & \nworkflows`, items: [['Claude', 'claude'], ['n8n', 'n8n'], ['Zapier', 'zapier'], ['HubSpot', 'hubspot'], ['GoHighLevel', 'gohighlevel']] } ] },

  /* ===================== 01 · PAGURAI ===================== */
  { id: 'pagurai', type: 'chapter', theme: 'blue', n: '01', left: 'Chapter 01', right: 'Pagurai',
    title: `Pagurai in\nmotion`,
    body: `A studio that sells AI content has to show it first.\nSo we cast a car and gave it a city.`,
    note: `no car was parked for this`,
    meta: [['Client', 'Pagurai'], ['Role', 'AI creative direction'], ['Scope', 'Storyboard · Keyframes · Film'], ['Year', '2026']] },

  /* ---------- Caso de estudio del automóvil: tres secciones ----------
     CF = fotogramas de la película · SB = dibujos del storyboard. */
  { id: 'pagurai-storyboard', type: 'panels', theme: 'paper', left: '01 · Storyboard', right: 'Sixteen scenes · Original drawings',
    title: `[[Storyboard]]`,
    body: `The film never lists what the car can do. It shows what the street does when the car goes by.\n\n((The city makes the pitch.))`,
    scenes: ['Aerial city view', 'Front detail', 'Couple observing', 'Showroom display', 'Dog in the street', 'Urban mobility', 'Rearview mirror', 'Man recording',
      'Wheel detail', 'Urban hero shot', 'Overhead view', 'Side profile', 'Female driver', 'Cinematic hero', 'Final rear view', 'Closing frame']
      .map((title, i) => ({ title, image: { src: SB + String(i + 1).padStart(2, '0') + '.jpg', alt: 'Storyboard drawing: ' + title, frame: i === 15 } })) },

  /* Seis imágenes. El orden decide el tamaño: 1 grande, 2 y 3 apiladas a su lado, 4 a 6 en la fila de abajo */
  { id: 'pagurai-keyframes', type: 'keyframes', theme: 'night', left: '02 · Selected keyframes', right: 'Six angles · One light',
    title: `Selected\n{{keyframes}}`,
    body: `Everything around the car is stone, dust and late sun. The paint is the only cold thing in the frame.`,
    images: [
      { src: CF + 'front-lights.jpg', pos: '50% 50%', alt: 'Front of the blue car with its headlights on' },
      { src: CF + 'aerial.jpg', pos: '50% 45%', alt: 'Aerial view of the car crossing an intersection' },
      { src: CF + 'mirror.jpg', pos: '50% 35%', alt: 'Two people on scooters reflected in the wing mirror' },
      { src: CF + 'side.jpg', pos: '88% 50%', alt: 'Side profile of the car seen from a doorway' },
      { src: CF + 'wheel.jpg', pos: '66% 50%', alt: 'Close view of the front wheel in motion' },
      { src: CF + 'rear-a.jpg', pos: '45% 60%', alt: 'Rear of the car driving towards the low sun' } ] },

  /* El archivo se cambia en video: · la imagen fija en poster: */
  { id: 'pagurai-film', type: 'film', format: 'cinema', theme: 'navy', left: '03 · Final film', right: 'Campaign film · 16:9 · 75 seconds',
    video: P1 + 'film/pagurai-car-film.mp4', poster: P1 + 'film/poster.jpg',
    kicker: 'From board to screen', title: `Final\nfilm`, hand: `golden hour, on demand`,
    body: `A car film built shot by shot from the board.` },

  /* ===================== 02 · PAGUREO ===================== */
  { id: 'pagureo', type: 'chapter', theme: 'pink', n: '02', left: 'Chapter 02', right: 'Pagureo',
    title: `Pagureo\nsits down`,
    body: `Two campaigns for a reclining sofa that lives between\nthe desk and the nap. The rule: real, not perfect.`,
    note: `the sofa is the calm one`,
    meta: [['Client', 'Pagureo'], ['Role', 'Creative direction'], ['Scope', 'E-commerce · Advertising'], ['Year', '2026']] },

  { id: 'pagureo-colours', type: 'split', theme: 'pink', left: 'Chapter 02 · Colour casting', right: 'One terrace · Four sofas',
    kicker: 'Now sitting →',
    steps: [
      { word: 'Orange', hand: 'the loud one ✶', image: P2 + 'stack-01.jpg' },
      { word: 'Navy', hand: 'the serious one ✶', image: P2 + 'stack-02.jpg' },
      { word: 'Cream', hand: 'the brave one ✶', image: P2 + 'stack-03.jpg' },
      { word: 'Grey', hand: 'the sensible one ✶', image: P2 + 'stack-04.jpg' } ],
    body: `Same terrace, same clouds, same flash. Only the sofa and the person on it change, so the colour does the talking.`,
    burst: { x: 175, y: 772, r: 84, a: 9, color: '--p-paper', text: `Take\na seat` } },

  { id: 'pagureo-storyboard', type: 'board', format: 'vertical', theme: 'paper', left: 'Chapter 02 · Storyboard', right: 'Vertical film · 9:16',
    title: 'Sit down', hand: 'eight frames from street to silence',
    shots: [
      { image: P2 + 'board-01.jpg', camera: 'Wide · walk', note: 'too many tabs open' },
      { image: P2 + 'board-02.jpg', camera: 'Over shoulder', note: 'she spots it' },
      { image: P2 + 'board-03.jpg', camera: 'Wide · locked', note: 'the approach' },
      { image: P2 + 'board-04.jpg', camera: 'Detail · hand', note: 'fabric first' },
      { image: P2 + 'board-05.jpg', camera: 'Medium', note: 'the sit' },
      { image: P2 + 'board-06.jpg', camera: 'Medium · hold', note: 'shoulders drop' },
      { image: P2 + 'board-07.jpg', camera: 'Close · front', note: 'eye contact' },
      { image: P2 + 'board-08.jpg', camera: 'Close · push in', note: 'gone. do not disturb' } ] },

  { id: 'pagureo-hero', type: 'framed', theme: 'pink', image: { src: P2 + 'framed-01.jpg', pos: '50% 62%' }, caption: 'afternoon plans, cancelled' },

  { id: 'pagureo-posters', type: 'pics', layout: 'four', theme: 'pink',
    items: [1, 2, 3, 4].map(n => ({ image: P2 + `poster-0${n}.jpg` })) },

  { id: 'pagureo-film', type: 'film', theme: 'navy', left: 'Now showing', right: 'Vertical film · Frames',
    frames: [1, 2, 3, 4].map(n => P2 + `film-0${n}.jpg`), video: '',
    kicker: 'Chapter 02 · The film', title: `Goals\nfor 2027`, hand: `goal one: sit down`,
    body: `A list, a pen and a woman who needs a break. The film follows her from the notebook to the chair and stops there.` },

  { id: 'pagureo-out-of-office', type: 'spotlight', tall: false, theme: 'paper', left: 'Campaign', right: 'Pagureo · Fuera de oficina',
    title: 'Out of office', hand: 'the office is two steps away. good luck reaching it.',
    burst: { x: 1246, y: 196, r: 86, a: 9, color: '--p-pink', text: `Back\nin five` },
    images: [P2 + 'look-01.jpg', { src: P2 + 'look-02.jpg', pos: '50% 60%' }, { src: P2 + 'look-03.jpg', pos: '50% 60%' }] },

  /* ===================== 03 · JEFFREY LEVINSON ===================== */
  { id: 'jeffrey', type: 'chapter', theme: 'night', n: '03', left: 'Chapter 03', right: 'Jeffrey Levinson',
    title: `Three\nNights`,
    body: `Three women, three evenings, three clutches. A campaign\nwhere the bag gets noticed before the name does.`,
    note: `bring a coat. it rains in night three`,
    meta: [['Client', 'Jeffrey Levinson'], ['Role', 'Creative direction'], ['Scope', 'Concept · Casting · Product · Stills'], ['Year', '2026']] },

  /* ---------- Caso de estudio completo: de la idea a la campaña ----------
     JB = boards y fichas · JN = fotografías de las tres noches · JF = selección final.
     full: imagen que se abre al ampliar (si no se pone, se abre la misma). */
  { id: 'jeffrey-concept', type: 'research', theme: 'paper', left: '01 · Creative concept & visual research', right: 'The original moodboard',
    title: `Creative\n[[concept]]`,
    body: `Before any campaign image there was one wall: who she is, how the bag is built and what the brand would never do.`,
    board: { src: JB + 'moodboard.webp', alt: 'Complete moodboard for the Jeffrey Levinson campaign' }, hint: 'Open the board +',
    /* at: posición del número sobre el tablero, en % */
    notes: [
      { at: [59, 4], title: 'Casting', text: 'Faces first, wardrobe later.' },
      { at: [79.5, 25], title: 'Product sheets', text: 'Shape, clasp, finish and scale, drawn out.' },
      { at: [1.2, 46], title: 'The no list', text: 'Campaign styles that do not fit, crossed out early.' },
      { at: [26.6, 46], title: 'Editorial', text: 'Fashion pages, not catalogue pages.' },
      { at: [60.8, 46], title: 'Packshots', text: 'Every angle, open and closed.' },
      { at: [1.2, 67], title: 'Style and street', text: 'How a clutch is really held.' },
      { at: [50.5, 67], title: 'After dark', text: 'Candles, foyers, cars. The light of the campaign.' },
      { at: [73.5, 77], title: 'Workflow', text: 'Context, ideation, execution. No image without approved context.' } ],
    points: [
      ['Luxury', `Evening does not mean a black uniform. Ivory satin, cobalt velvet and camel wool carry the three nights.`],
      ['Cinema', `Fixed lenses, film grain and light that belongs to the scene: a lantern, a chandelier, a street lamp.`],
      ['Editorial', `Vertical frames, a room full of other people, and one object that stays readable in all of it.`] ] },

  { id: 'jeffrey-casting', type: 'casting', theme: 'night', left: '02 · AI casting & character development', right: 'Five character boards',
    title: `AI\n{{casting}}`,
    body: `Nobody walks on set without a board. Four views each: close, medium, full length and in motion or in profile.`,
    /* [archivo, ancho, alto]: los boards se muestran completos, sin recorte */
    boards: [['cast-01', 1122, 1402], ['cast-02', 1086, 1448], ['cast-03', 1086, 1448], ['cast-05', 1122, 1402], ['cast-04', 1103, 1426]]
      .map(([f, w, h], i) => ({ src: JB + f + '.webp', w, h, alt: `Character board ${i + 1} of 5, four views of the same model` })),
    hand: `cast once. keep the face.`,
    points: [
      ['Face', `The close-up fixes the features that every later frame has to keep.`],
      ['Body', `Full-length views set height and proportion before any gown does.`],
      ['Continuity', `Plain wall, even light. If she changes on location, it shows.`] ] },

  { id: 'jeffrey-product', type: 'dossier', theme: 'paper', left: '03 · Product intelligence & fidelity', right: 'Two shapes · Three finishes',
    title: `Product\n[[fidelity]]`,
    body: `A mirror finish and a clasp a few millimetres wide are easy to get wrong. So the bag was studied before it was staged.`,
    sheets: [
      { src: P3 + 'tall-01.jpg', w: 1600, h: 1999, alt: 'Elina PLUS product sheet: views, dimensions, finishes and details' },
      { src: P3 + 'tall-02.jpg', w: 1333, h: 2000, alt: 'Elina PLUS material board: chain, hardware, lining and colour variants' } ],
    details: [
      { image: { src: JB + 'clasp.webp', full: JB + 'hardware.webp', alt: 'Clasp close-up, from the hardware sheet' }, label: 'Clasp', text: 'Ring and hinged tab' },
      { image: { src: JB + 'clasp-parts.webp', full: JB + 'hardware.webp', fit: 'contain', alt: 'Clasp parts with measurements, from the hardware sheet' }, label: 'Hardware', text: 'Four parts, measured' },
      { image: { src: JB + 'chain.webp', full: P3 + 'tall-02.jpg', alt: 'Gold chain on the Malbec clutch, from the material board' }, label: 'Chain', text: 'Link, fall, anchor' },
      { image: { src: JB + 'interior.webp', full: P3 + 'tall-01.jpg', alt: 'Open clutch showing the lining, from the product sheet' }, label: 'Interior', text: 'Frame and lining' } ],
    views: { image: { src: JB + 'views.webp', full: P3 + 'tall-01.jpg', alt: 'Front, side and top drawings of the Elina PLUS with dimensions' }, label: 'Elina PLUS · Front, side, top', text: '8.5 × 5.0 × 3.0 in on the product sheet' },
    variants: [
      { image: { src: JB + 'malbec.webp', full: P3 + 'tall-01.jpg', alt: 'Elina PLUS in Malbec lacquer' }, name: 'Elina PLUS', specs: [['Finish', 'Malbec lacquer'], ['Hardware', 'Gold'], ['Stars in', 'Vintage']] },
      { image: { src: JB + 'gunmetal.webp', full: P3 + 'tall-01.jpg', alt: 'Elina PLUS in mirrored black chrome' }, name: 'Elina PLUS', specs: [['Finish', 'Mirrored black chrome'], ['Hardware', 'Gunmetal'], ['Stars in', 'Intermission']] },
      { image: { src: P3 + 'detail-03.jpg', pos: '50% 48%', alt: 'Finley in Touring Red on a wet car roof' }, name: 'Finley', specs: [['Finish', 'Touring Red lacquer'], ['Hardware', 'Polished chrome'], ['Size', '23.5 × 12.1 × 4.8 cm'], ['Stars in', 'Between Places']] } ] },

  /* layout: 'estate' | 'foyer' | 'street'. Cada noche tiene su propia composición */
  { id: 'jeffrey-night-1', type: 'night', layout: 'estate', theme: 'wine', left: '04 · Three Nights', right: 'Night one · Elina PLUS · Malbec lacquer',
    kicker: 'Heritage & Connoisseurship', title: 'Vintage', hand: 'a cellar, a car, a very slow goodbye.',
    body: `An autumn evening on a country estate. An old British roadster, tobacco leather, candlelight. The bag looks inherited.`,
    images: [
      { src: P3 + 'vintage-02.jpg', alt: 'Woman in ivory satin seated in a classic green roadster, holding the Malbec clutch' },
      { src: JN + 'dinner.webp', alt: 'Leaving a candlelit dinner with the Malbec clutch' },
      { src: P3 + 'vintage-03.jpg', alt: 'Walking across a gravel courtyard towards the car' },
      { src: JN + 'interior.webp', pos: '50% 62%', alt: 'Malbec clutch on a tobacco leather car seat' } ] },

  { id: 'jeffrey-night-2', type: 'night', layout: 'foyer', theme: 'blue', left: '04 · Three Nights', right: 'Night two · Elina PLUS · Mirrored black chrome',
    kicker: 'Theatrical Brilliance & Modern Drama', title: 'Intermission', hand: 'fifteen minutes. everybody looked.',
    body: `The pause between two acts of an opera. Cobalt velvet, a crowded foyer and a clutch that reflects everyone in it.`,
    images: [
      { src: P3 + 'intermission-02.jpg', alt: 'Conversation in the opera foyer' },
      { src: P3 + 'detail-02.jpg', alt: 'Mirrored clutch reflecting the foyer' },
      { src: P3 + 'intermission-01.jpg', alt: 'Woman in cobalt velvet standing in the crowd' },
      { src: P3 + 'intermission-03.jpg', alt: 'On the marble staircase with the mirrored clutch' } ] },

  { id: 'jeffrey-night-3', type: 'night', layout: 'street', theme: 'night', left: '04 · Three Nights', right: 'Night three · Finley · Touring Red',
    kicker: 'Urban Autonomy & Kinetic Transition', title: `Between\n{{places}}`, hand: 'rain, a crossing, one red thing.',
    body: `After the gallery, before dinner. Wet asphalt, concrete, a camel coat and a red clutch that never slows down.`,
    images: [
      { src: P3 + 'between-01.jpg', alt: 'Crossing a wet street at night with the red clutch' },
      { src: JN + 'camel.webp', alt: 'Red Finley clutch held against a camel coat' },
      { src: P3 + 'between-03.jpg', alt: 'At a gallery opening with the red clutch' } ] },

  { id: 'jeffrey-production', type: 'plan', theme: 'paper', left: '05 · Planning & visual production', right: 'Board → Frame',
    title: `Board to\n[[frame]]`,
    body: `The plan lived in boards and written shot notes. Each one has a frame that answers it.`,
    pairs: [
      { label: 'Character', board: { src: JB + 'cast-01.webp', w: 1122, h: 1402, alt: 'Character board' }, frame: { src: JF + 'gala.webp', alt: 'The same character at a candlelit gala with a red clutch' }, note: 'new room, same face' },
      { label: 'Finish', board: { src: JB + 'gunmetal.webp', full: P3 + 'tall-01.jpg', w: 375, h: 305, alt: 'Gunmetal finish on the product sheet' }, frame: { src: JN + 'sill.webp', pos: '55% 50%', alt: 'Mirrored clutch on a marble sill reflecting the foyer' }, note: 'a mirror needs a room' },
      { label: 'Hardware', board: { src: JB + 'chain.webp', full: P3 + 'tall-02.jpg', w: 1, h: 1, alt: 'Chain and clasp on the material board' }, frame: { src: P3 + 'detail-01.jpg', alt: 'Malbec clutch with gold chain beside a candle' }, note: 'gold, by candlelight' } ],
    sequence: { title: 'Night three, shot by shot', shots: [
      { image: { src: P3 + 'seq-01.jpg', alt: 'Stepping out of a gallery at night' }, n: 'C3-03', title: 'Out of the gallery', lens: '85 mm · f/2.0', light: 'Gallery fluorescent, wet street' },
      { image: { src: P3 + 'seq-02.jpg', alt: 'Buying white flowers from a street stall' }, n: 'C3-04', title: 'Night flowers', lens: '50 mm · f/2.0', light: 'Bare bulbs over the stall' },
      { image: { src: P3 + 'between-02.jpg', alt: 'Waiting with a friend under a colonnade' }, n: 'C3-05', title: 'Waiting with a friend', lens: '85 mm · f/2.4', light: 'Gold reflections on the pavement' },
      { image: { src: P3 + 'seq-03.jpg', alt: 'Opening a door with flowers in hand' }, n: 'C3-06', title: 'The door', lens: '50 mm · f/1.8', light: 'Warm hallway, blue city' } ] } },

  /* Dos bloques: la primera imagen de cada uno es la grande; las otras cuatro la acompañan */
  { id: 'jeffrey-final', type: 'finale', theme: 'navy', left: '06 · Final campaign', right: 'Portraits · Product · Places',
    title: `Final\n{{campaign}}`, hand: 'the bag got noticed first.',
    blocks: [
      [ { src: JF + 'gown.webp', alt: 'Woman in a navy gown seated in the open door of a burgundy car' },
        { src: P3 + 'vintage-01.jpg', alt: 'Portrait in a stone cellar with the Malbec clutch' },
        { src: JF + 'malbec.webp', alt: 'Malbec clutch and gold chain on travertine' },
        { src: JN + 'reflection.webp', alt: 'Mirrored clutch held in the opera foyer' },
        { src: JF + 'steps.webp', alt: 'Leaving a townhouse at night with a wine clutch' } ],
      [ { src: JF + 'garden.webp', alt: 'Woman in ivory laughing at a candlelit dinner, gold clutch in hand' },
        { src: JN + 'bar.webp', alt: 'At the opera bar with the mirrored clutch' },
        { src: JF + 'gold.webp', alt: 'Portrait against a weathered wall with a gold clutch' },
        { src: JN + 'exit.webp', alt: 'Leaving the opera house at night' } ] ],
    credits: [['Creative Director & Partner', 'Joseph Arce'], ['Creative direction & brand strategy', 'Paguro Creative / Pagurai'], ['Content creation & development', 'Danna Olarte'], ['Client', 'Jeffrey Levinson']] },

  /* ===================== 04 · COLCHONES ===================== */
  { id: 'colchones', type: 'chapter', theme: 'cobalt', n: '04', left: 'Chapter 04', right: 'Colchones',
    title: `Colchones,\nwide awake`,
    body: `A mattress is a grey rectangle until someone\nlies on it. The work was finding that someone.`,
    note: `quality control took a nap`,
    meta: [['Client', '[CLIENT NAME]'], ['Role', 'Product creative direction'], ['Scope', 'Commercial content'], ['Year', '2026']] },

  { id: 'colchones-hero', type: 'framed', theme: 'cobalt', image: { src: P4 + 'framed-01.jpg', pos: '50% 62%' }, caption: 'the grey rectangle, looking its best' },

  { id: 'colchones-sizes', type: 'pics', layout: 'cards', theme: 'cobalt',
    items: [{ image: { src: P4 + 'size-01.png', fit: 'contain' }, caption: '100, for one' }, { image: { src: P4 + 'size-02.png', fit: 'contain' }, caption: '120, for one who moves' }, { image: { src: P4 + 'size-03.png', fit: 'contain' }, caption: '140, for negotiations' }] },

  { id: 'colchones-campaign', type: 'pics', layout: 'uneven', theme: 'cobalt',
    items: [{ image: { src: P4 + 'uneven-01.jpg', pos: '50% 35%' }, caption: 'morning, eventually' }, { image: P4 + 'uneven-02.jpg', caption: 'touch before price' }, { image: P4 + 'uneven-03.jpg', caption: 'slippers stay' }] },

  { id: 'colchones-storyboard', type: 'sequence', theme: 'paper', left: 'Chapter 04 · Storyboard', right: 'First frame → last frame',
    title: 'Good morning', hand: 'the motion goes in between',
    shots: [
      { n: 'First frame', image: { src: P4 + 'uneven-03.jpg', pos: '50% 60%' }, camera: 'Wide · high angle', note: 'an empty bed, slippers waiting' },
      { n: 'Last frame', image: { src: P4 + 'uneven-01.jpg', pos: '50% 38%' }, camera: 'Wide · eye level', note: 'someone slept very well' } ] },

  { id: 'colchones-film', type: 'film', theme: 'navy', left: 'Now showing', right: 'Product film · Pending',
    frames: [P4 + 'film-01.jpg'], video: '',
    kicker: 'Chapter 04 · The film', title: `[Film\ntitle]`, hand: `[one line about the film]`,
    body: `[Two sentences: what happens in the film and what it was made for.]` },

  /* ===================== CIERRE ===================== */
  { id: 'workflow', type: 'rows', theme: 'night', left: 'Production workflow', right: 'Every project, same order',
    title: 'How it {{runs}}',
    rows: [
      ['Step 01', 'References', 'Images, light, mood', 'steal the feeling, not the frame'],
      ['Step 02', 'Storyboard', 'Shots, camera, order', 'cheap to change here'],
      ['Step 03', 'Character', 'Angles and gestures', 'cast once, keep the face'],
      ['Step 04', 'Product', 'Shape, finish, scale', 'the part we never fake'],
      ['Step 05', 'Scene', 'Set, props, weather', 'rain on request'],
      ['Step 06', 'Images', 'Generate, select, retouch', 'most of it gets deleted'],
      ['Step 07', 'Film', 'Motion, edit, sound', 'then we go home'] ] },

  { id: 'archive', type: 'grid', theme: 'cobalt', title: 'Loose frames', hand: 'no plot, just pictures',
    images: Array.from({ length: 16 }, (_, i) => ({ src: AR + `archive-${String(i + 1).padStart(2, '0')}.jpg`, pos: i === 5 ? '50% 40%' : [2, 12].includes(i) ? '50% 15%' : '50% 60%' })) },

  { id: 'marquee-2', type: 'marquee', color: '--p-pink', speed: 60,
    items: ['Got a product?', "Let's shoot it", 'No studio needed'] },

  { id: 'contact', type: 'contact', theme: 'night', left: 'The end', right: 'Joseph Arce · 2027',
    title: `Your\nbrief?`,
    burst: { x: 1144, y: 276, r: 122, a: 9, line: false, text: `Send me\nthe weird\none` },
    burst2: { x: 1166, y: 556, r: 79, a: -8, line: false, color: '--p-pink', text: `Hello!` },
    hand: `tell me what you sell. I'll board it.`,
    /* Con enlace: ['Email', 'correo', 'mailto:correo'] */
    meta: [['Email', 'Josephar2447@hotmail.com', 'mailto:Josephar2447@hotmail.com'], ['Phone', '+57 318 4625453', 'tel:+573184625453']] }
] };
