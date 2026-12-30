
/* =====================================================================
   CADASTRO DE PRODUTOS – edite só esta parte.
   Menu, submenu, carrossel, destaque, catálogo e rodapé se montam sozinhos.
   ===================================================================== */
const IMG = 'https://jacbarcelosinteriores.com.br/wp-content/uploads/2026/12/';
// Quando migrar para o mjb.com.br, suba as imagens lá e troque o endereço acima.

const PRODUTOS = [
  {
    id: 'universo-das-sobrancelhas',
    nome: 'Universo das Sobrancelhas',
    categoria: 'Beleza & Estética',
    resumo: 'Torne-se Designer de Sobrancelhas e tenha agenda cheia, mesmo começando do zero.',
    miniatura: IMG + 'Design-sem-nome.webp',
    pagina: 'https://jacbarcelosinteriores.com.br/universo-das-sobrancelhas/',
    // depois de migrar: 'https://mjb.com.br/universo-das-sobrancelhas/'
    saibaMais: 'universo-das-sobrancelhas/', // botão "Saiba mais" do carrossel: página no próprio site
    checkout: 'https://pay.kiwify.com.br/5TXNgUZ?afid=eFCwF96p',
    precoDe: 'R$ 297,00', preco: 'R$ 78,90', parcelas: 'ou 12x de R$ 8,16',
    // Só preencha com avaliações reais deste produto; sem este campo, o slide não mostra a nota.
    avaliacao: { nota: '4,97', total: '3.312' },
    itens: [
      '+70 aulas do básico ao avançado',
      'Técnica Epi’s, Mapeamento, Henna e Epilação',
      'Design completo em até 1 hora',
      'Bônus: Cílios, Manicure e Pedicure e Ficha de Anamnese',
      '10 certificados, app e comunidade privada'
    ],
    // Cada item vira um slide no carrossel do início.
    // Use fotos grandes (pelo menos 1200px): o quadro do slide tem até 620px de altura.
    // "quadrada: true" evita cortar as laterais de uma arte quadrada com texto.
    // "posicao" escolhe que parte da foto aparece (ex.: '80% center' = mais à direita).
    slides: [
      { foto: 'Design-sem-nome.webp', posicao: '80% center', tag: 'Design Avançado',
        titulo: 'Torne-se <span class="serif amarelo">Designer</span> de Sobrancelhas',
        texto: 'Do zero à agenda cheia: aprenda o passo a passo que as clientes procuram.' },
      { foto: 'IMG_5261-1.webp', posicao: '92% center', tag: 'Técnica Epi’s',
        titulo: 'Design perfeito em <span class="serif amarelo">até 1 hora</span>',
        texto: 'Atenda mais clientes por dia com uma técnica rápida, precisa e atual.' },
      { foto: 'Design-sem-nome-1.webp', tag: 'App e comunidade',
        titulo: 'Estude pelo <span class="serif amarelo">app</span>, no seu ritmo',
        texto: '+70 aulas, 10 certificados e uma comunidade privada de alunas no seu celular.' }
    ],
    destaque: true, ativo: true
  },

  {
    id: 'paleta-perfeita',
    nome: 'Paleta Perfeita',
    categoria: 'Casa & Decoração',
    resumo: 'Pare de errar nas cores e tenha uma casa harmoniosa de verdade, sem precisar de um projeto completo.',
    miniatura: 'img/paleta-perfeita.webp',
    pagina: 'https://jacbarcelosinteriores.com.br/paleta-perfeita/',
    checkout: 'https://pay.kiwify.com.br/tOJSdUs',
    precoDe: 'R$ 297,00', preco: 'R$ 67,00', parcelas: '',
    itens: [
      'Como as cores agem no ambiente',
      'Passo a passo para montar a sua paleta',
      'Cores que conversam entre os ambientes',
      'Luz, piso e móveis que você já tem',
      'Os erros mais comuns (e como evitá-los) + bônus'
    ],
    slides: [
      { foto: 'img/paleta-perfeita.webp', quadrada: true, tag: 'Curso online · Paleta Perfeita',
        titulo: 'Pare de errar nas cores e tenha uma casa <span class="serif amarelo">harmoniosa</span>',
        texto: 'O passo a passo para escolher as cores ideais para cada ambiente da sua casa, por apenas R$ 67.' }
    ],
    ativo: true
  },

  {
    id: 'creme-anti-estrias',
    nome: 'Creme Anti-Estrias',
    categoria: 'Beleza & Estética',
    resumo: 'Previne novas estrias e reforça a elasticidade da pele. Cheiro bom e textura maravilhosa.',
    miniatura: 'img/creme-antiestrias-card.webp',
    externo: true, // produto vendido fora do site: os links abrem a loja em outra aba
    pagina: 'https://s.shopee.com.br/1D8bnSNrC',
    checkout: 'https://s.shopee.com.br/1D8bnSNrC',
    preco: '', // vazio = mostra "Na Shopee" no lugar do preço
    slides: [
      // "video" toca sem som quando o slide aparece; "foto" é a capa; "tempo" é a duração do slide
      { foto: 'img/creme-antiestrias.webp', video: 'img/creme-antiestrias.mp4', tempo: 8000, tag: 'Creme Anti-Estrias',
        titulo: 'Diga adeus às <span class="serif amarelo">estrias</span>',
        texto: 'Previne novas estrias e reforça a elasticidade da pele. Cheiro bom e textura maravilhosa.' }
    ],
    botao: 'Comprar na Shopee',
    ativo: true
  },

  /* ---- MODELO para os próximos produtos (ativo:false = "Em breve").
         Preencha e mude para ativo:true quando estiver no ar. ---- */
  { id:'produto-2', nome:'Seu próximo curso', categoria:'Beleza & Estética',
    resumo:'Uma frase curta sobre a transformação que ele entrega.', ativo:false }
];

/* Banner da loja no carrossel do início (a ordem dos slides é sorteada a cada visita) */
const BANNER_LOJA = {
  foto: 'img/banner-loja.webp', quadrada: true, tag: 'Loja na Shopee',
  titulo: 'Conheça também a nossa <span class="serif amarelo">loja</span>',
  texto: 'Veja os produtos disponíveis e compre direto pela Shopee.',
  p: { nome: 'Loja na Shopee', checkout: 'https://shopee.com.br/manoel259', botao: 'Visitar a loja' }
};

/* Galeria "Técnicas que você vai dominar" (fotos da sua página de vendas) */
const TECNICAS = [
  ['3-1.webp','Design Avançado','Sobrancelhas'],
  ['1-2.webp','Técnica Epi’s','Sobrancelhas'],
  ['5-1.webp','Mapeamento Facial','Sobrancelhas'],
  ['4-1.webp','Aplicação da Henna','Sobrancelhas'],
  ['7-1.webp','Henna Ombré','Sobrancelhas'],
  ['2-2.webp','Marcação com a Linha','Sobrancelhas'],
  ['6-3.webp','Lash Lifting','Bônus · Cílios'],
  ['1-1.webp','Epilação Egípcia','Sobrancelhas']
];

const DEPOIMENTOS = ['4.jpg','5.jpg','1.jpg','2.jpg','3.jpg'].map(n => IMG + n);
const TEMPO_SLIDE = 6000;
const LOGO = document.querySelector('.logo img').src;

/* ===================================================================== */
const $ = s => document.querySelector(s);
const ativos = PRODUTOS.filter(p => p.ativo);
const categorias = [...new Set(PRODUTOS.map(p => p.categoria))];
const principal = PRODUTOS.find(p => p.destaque && p.ativo) || ativos[0];
// Endereço completo ou arquivo do próprio site (pasta img/) é usado como está;
// só o nome do arquivo busca na pasta de uploads (IMG).
const aba = p => p.externo ? ' target="_blank" rel="noopener"' : '';
const foto = f => /^(https?:|img\/)/.test(f) ? f : IMG + f;

/* ---------- Mega menu (desktop) ---------- */
$('#megaGrid').innerHTML = categorias.map(cat => `
  <div><h4>${cat}</h4>
    ${PRODUTOS.filter(p => p.categoria === cat).map(p => `
      <a class="mega-prod ${p.ativo ? '' : 'em-breve'}" href="${p.pagina || '#'}"${aba(p)}>
        ${p.miniatura ? `<img src="${p.miniatura}" alt="">` : `<div class="ph"></div>`}
        <div><strong>${p.nome}</strong><span>${p.ativo ? (p.preco || (p.externo ? 'Ver na Shopee' : 'Saiba mais')) : 'Em breve'}</span></div>
      </a>`).join('')}
  </div>`).join('');

/* ---------- Gaveta (mobile) ---------- */
$('#gavetaConteudo').innerHTML = categorias.map((cat, i) => `
  <div class="acordeao ${i === 0 ? 'aberto' : ''}">
    <button>${cat}</button>
    <div class="acordeao-corpo"><div>
      ${PRODUTOS.filter(p => p.categoria === cat).map(p =>
        `<a href="${p.pagina || '#'}" class="${p.ativo ? '' : 'em-breve'}"${aba(p)}>
          ${p.miniatura ? `<img src="${p.miniatura}" alt="">` : ''}${p.nome}${p.ativo ? '' : ' · em breve'}</a>`).join('')}
    </div></div>
  </div>`).join('');
document.querySelectorAll('#gavetaConteudo .acordeao>button').forEach(b =>
  b.addEventListener('click', () => b.parentElement.classList.toggle('aberto')));

const header = $('#header'), mega = $('#mega'), veu = $('#veu'), gaveta = $('#gaveta');
function fecharTudo(){
  mega.classList.remove('aberto'); gaveta.classList.remove('aberta'); veu.classList.remove('ativo');
  $('#btnProdutos').setAttribute('aria-expanded','false'); $('#btnMenu').setAttribute('aria-expanded','false');
  atualizarHeader();
}
$('#btnProdutos').addEventListener('click', () => {
  const abrir = !mega.classList.contains('aberto'); fecharTudo();
  if (abrir){ mega.classList.add('aberto'); veu.classList.add('ativo'); header.classList.add('solido'); $('#btnProdutos').setAttribute('aria-expanded','true'); }
});
$('#btnMenu').addEventListener('click', () => { gaveta.classList.add('aberta'); veu.classList.add('ativo'); $('#btnMenu').setAttribute('aria-expanded','true'); });
$('#fecharGaveta').addEventListener('click', fecharTudo);
document.querySelectorAll('[data-fecha]').forEach(a => a.addEventListener('click', fecharTudo));
veu.addEventListener('click', fecharTudo);
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharTudo(); });
function atualizarHeader(){
  if (mega.classList.contains('aberto')) return;
  header.classList.toggle('solido', window.scrollY > 40);
}
window.addEventListener('scroll', atualizarHeader, {passive:true});
['#navComprar','#gavetaComprar','#ctaBotao','#destaqueComprar'].forEach(s => $(s).href = principal.checkout);

/* ---------- Carrossel: slides de todos os produtos ativos ---------- */
const listaSlides = ativos.flatMap(p => (p.slides && p.slides.length ? p.slides :
  [{ foto: p.miniatura, tag: p.nome, titulo: p.nome, texto: p.resumo }]).map(s => ({...s, p})));
listaSlides.push(BANNER_LOJA);
// ordem aleatória a cada visita (embaralhamento de Fisher-Yates)
for (let i = listaSlides.length - 1; i > 0; i--){
  const j = Math.floor(Math.random() * (i + 1));
  [listaSlides[i], listaSlides[j]] = [listaSlides[j], listaSlides[i]];
}
const slidesEl = $('#slides'), pontosEl = $('#pontos'), hero = $('#hero');
slidesEl.innerHTML = listaSlides.map((s, i) => `
  <article class="slide ${i === 0 ? 'ativo' : ''}" aria-label="${i+1} de ${listaSlides.length}">
    <div class="slide-fundo" style="background-image:url('${foto(s.foto)}')"></div>
    <div class="slide-grade">
      <div class="slide-texto">
        <div class="etiqueta">${s.p.nome}</div>
        ${i === 0 ? `<h1>${s.titulo}</h1>` : `<h2>${s.titulo}</h2>`}
        <p>${s.texto}</p>
        ${s.p.avaliacao ? `<div class="avaliacao"><span class="estrelas">★★★★★</span><b>${s.p.avaliacao.nota}</b> · ${s.p.avaliacao.total} avaliações</div>` : ''}
        <div class="slide-acoes">
          <a class="btn btn-amarelo" href="${s.p.checkout}" target="_blank" rel="noopener">${s.p.botao || 'Comprar agora'}</a>
          ${s.p.pagina && !s.p.externo ? `<a class="btn btn-vidro" href="${s.p.saibaMais || s.p.pagina}">Saiba mais</a>` : ''}
        </div>
      </div>
      <div class="slide-foto${s.quadrada ? ' quadrada' : ''}${s.video ? ' com-video' : ''}"${s.video ? ` style="background-image:url('${foto(s.foto)}')"` : ''}>
        ${s.video ? `<video src="${foto(s.video)}" poster="${foto(s.foto)}" aria-label="${s.tag}" muted loop playsinline preload="none"></video>` : `<img src="${foto(s.foto)}" alt="${s.tag}" ${s.posicao ? `style="object-position:${s.posicao}"` : ''} ${i === 0 ? '' : 'loading="lazy"'}>`}
        <div class="foto-tag"><i></i>${s.tag}</div>
      </div>
    </div>
  </article>`).join('');
pontosEl.innerHTML = listaSlides.map((_, i) => `<button class="ponto ${i === 0 ? 'ativo' : ''}" aria-label="Ir para o slide ${i+1}"><i></i></button>`).join('');

const slides = [...slidesEl.children], pontos = [...pontosEl.children];
let atual = 0, timer;
function irPara(n){
  slides[atual].classList.remove('ativo'); pontos[atual].classList.remove('ativo');
  atual = (n + slides.length) % slides.length;
  slides[atual].classList.add('ativo'); void pontos[atual].offsetWidth; pontos[atual].classList.add('ativo');
  reiniciar(); tocarVideo();
}
function reiniciar(){
  clearTimeout(timer);
  const tempo = listaSlides[atual].tempo || TEMPO_SLIDE;
  hero.style.setProperty('--tempo', tempo + 'ms');
  if (slides.length > 1) timer = setTimeout(() => irPara(atual + 1), tempo);
}
// o vídeo só é baixado e tocado quando o slide dele aparece; clicar nele pausa ou continua
function tocarVideo(){
  slides.forEach((s, i) => {
    const v = s.querySelector('video'); if (!v) return;
    v.muted = true;
    if (i === atual){ v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
  });
}
pontos.forEach((p, i) => p.addEventListener('click', () => irPara(i)));
$('#anterior').addEventListener('click', () => irPara(atual - 1));
$('#proximo').addEventListener('click', () => irPara(atual + 1));
hero.addEventListener('mouseenter', () => { clearTimeout(timer); hero.classList.add('pausado'); });
hero.addEventListener('mouseleave', () => { hero.classList.remove('pausado'); reiniciar(); });
let x0 = null;
hero.addEventListener('touchstart', e => x0 = e.touches[0].clientX, {passive:true});
hero.addEventListener('touchend', e => {
  if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) irPara(atual + (dx < 0 ? 1 : -1)); x0 = null;
});
if (slides.length < 2){ pontosEl.style.display = 'none'; $('#anterior').style.display = $('#proximo').style.display = 'none'; }
reiniciar(); tocarVideo();
slidesEl.querySelectorAll('video').forEach(v => v.addEventListener('click', () => v.paused ? v.play() : v.pause()));

/* ---------- Galeria de técnicas ---------- */
$('#galeriaTecnicas').innerHTML = TECNICAS.map(([f, nome, cat]) => `
  <div class="tecnica revelar"><img src="${foto(f)}" alt="${nome}" loading="lazy"><span><small>${cat}</small>${nome}</span></div>`).join('');

/* ---------- Produto em destaque ---------- */
$('#destaqueImg').src = foto('IMG_5261-1.webp'); $('#destaqueImg').alt = principal.nome;
$('#destaqueImg').style.objectPosition = '83% center';
$('#destaqueMini').src = foto('Design-sem-nome-1.webp');
$('#destaqueCat').textContent = principal.categoria;
$('#destaqueTitulo').textContent = principal.nome;
$('#destaqueDesc').textContent = principal.resumo;
$('#destaqueLista').innerHTML = (principal.itens || []).map(t => `<li>${t}</li>`).join('');
$('#destaqueDe').textContent = principal.precoDe || '';
$('#destaquePor').textContent = principal.preco || '';
$('#destaqueParc').textContent = principal.parcelas || '';
$('#destaqueSaiba').href = principal.pagina;
$('#ctaFinal').style.backgroundImage = `url('${foto('Design-sem-nome.webp')}')`;

/* ---------- Catálogo ---------- */
$('#filtros').innerHTML = ['Todos', ...categorias].map((c, i) =>
  `<button class="filtro ${i === 0 ? 'ativo' : ''}" data-cat="${c}">${c}</button>`).join('');
function montarGrade(cat){
  const lista = cat === 'Todos' ? PRODUTOS : PRODUTOS.filter(p => p.categoria === cat);
  $('#grade').innerHTML = lista.map(p => p.ativo ? `
    <a class="card" href="${p.pagina}"${aba(p)}>
      <div class="card-img"><img src="${p.miniatura}" alt="${p.nome}" loading="lazy"></div>
      <div class="card-corpo">
        <span class="card-cat">${p.categoria}</span><h3>${p.nome}</h3><p>${p.resumo}</p>
        <div class="card-rodape"><b>${p.preco || 'Na Shopee'}</b><span>${p.externo ? 'Comprar' : 'Ver curso'} →</span></div>
      </div>
    </a>` : `
    <div class="card breve">
      <div class="card-img"><img src="${LOGO}" alt=""></div>
      <div class="card-corpo">
        <span class="card-cat">${p.categoria}</span><h3>${p.nome}</h3><p>${p.resumo}</p>
        <div class="card-rodape"><b style="font-size:14px;color:var(--cinza)">Em breve</b></div>
      </div>
    </div>`).join('');
}
document.querySelectorAll('.filtro').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filtro').forEach(x => x.classList.remove('ativo'));
  b.classList.add('ativo'); montarGrade(b.dataset.cat);
}));
montarGrade('Todos');

/* ---------- Depoimentos ---------- */
$('#depoimentos').innerHTML = [...DEPOIMENTOS, ...DEPOIMENTOS]
  .map(src => `<img src="${src}" alt="Depoimento de aluna" loading="lazy">`).join('');

/* ---------- Rodapé ---------- */
$('#rodapeProdutos').insertAdjacentHTML('beforeend', ativos.map(p => `<a href="${p.pagina}"${aba(p)}>${p.nome}</a>`).join(''));
$('#ano').textContent = new Date().getFullYear();

/* ---------- Animação ao rolar ---------- */
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add('visivel'); obs.unobserve(e.target); }
}), {threshold:.12});
document.querySelectorAll('.revelar').forEach(el => obs.observe(el));
