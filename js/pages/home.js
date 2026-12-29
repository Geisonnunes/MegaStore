/* Página inicial: banners, prateleiras e categorias, tudo a partir do catálogo. */
import { createCarousel } from '../components/carousel.js'
import { initNewsletter } from '../components/newsletter.js'
import { productGrid } from '../components/product-card.js'
import { CATEGORIES, PRODUCTS, byId, catCount } from '../data/catalog.js'
import { initLayout } from '../layout.js'
import { $id, esc } from '../lib/dom.js'
import { plural } from '../lib/format.js'
import { icon } from '../lib/icons.js'
import { pricing } from '../lib/pricing.js'
import { categoryUrl } from '../lib/urls.js'

initLayout()

/* ---------- Faixa de vantagens ---------- */
document.querySelectorAll('[data-icon]').forEach((el) => {
   el.innerHTML = icon(el.dataset.icon, 34)
})

/* ---------- Banners ---------- */
const SLIDES = [
   {
      id: 'notebook-gamer-msi',
      tone: 'blue',
      title: 'Notebook gamer MSI',
      text: 'Potência para jogar sem travar e render no trabalho.',
      cta: 'Quero economizar',
      alt: 'Notebook gamer MSI visto de trás, com o logotipo do dragão',
      w: 1024,
      h: 800,
   },
   {
      id: 'playstation-5',
      tone: 'light',
      title: 'PlayStation 5',
      text: 'Jogos em até 4K e carregamento rápido.',
      cta: 'Ver oferta',
      alt: 'Console PlayStation 5 branco com controle DualSense',
      w: 500,
      h: 500,
   },
   {
      id: 'smart-band-4',
      tone: 'dark',
      title: 'Smart Band 4',
      text: 'Tela AMOLED colorida, com brilho ajustável para qualquer lugar.',
      cta: 'Ver produto',
      alt: 'Smart Band 4 com pulseira laranja mostrando a hora',
      w: 700,
      h: 600,
   },
].filter((s) => byId.has(s.id))

createCarousel($id('carousel'), SLIDES)

/* ---------- Prateleiras ---------- */
const deals = PRODUCTS.filter((p) => p.oldPrice)
   .sort((a, b) => pricing(b).discount - pricing(a).discount)
   .slice(0, 5)
$id('deals-grid').innerHTML = productGrid(deals)

const popular = PRODUCTS.filter((p) => !deals.includes(p))
   .sort((a, b) => Number(!!b.popular) - Number(!!a.popular))
   .slice(0, 10)
$id('popular-grid').innerHTML = productGrid(popular)

/* ---------- Categorias ---------- */
const CATEGORY_COVERS = {
   notebooks: 'notebook-dell-latitude',
   celulares: 'iphone-14-pro-max',
   games: 'playstation-5',
   setup: 'combo-gamer',
   hardware: 'placa-de-video-gtx-1650',
}

$id('cat-grid').innerHTML = CATEGORIES.map((cat) => {
   const cover = byId.get(CATEGORY_COVERS[cat.id])
   return `
      <a class="cat-tile" href="${categoryUrl(cat.id)}">
         <img src="${cover.image}" alt="" width="500" height="500" loading="lazy" />
         <span>${esc(cat.label)}<small>${plural(catCount(cat.id), 'produto', 'produtos')}</small></span>
      </a>`
}).join('')

/* ---------- Newsletter ---------- */
initNewsletter(
   $id('newsletter-form'),
   $id('news-email'),
   $id('newsletter-status')
)
