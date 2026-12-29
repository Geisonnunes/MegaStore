/* Página de produto: lê ?id= da URL e monta os detalhes. */
import { openCheckout } from '../components/checkout-modal.js'
import { productGrid } from '../components/product-card.js'
import { INSTALLMENTS, PDP_MAX_QTY } from '../config.js'
import { PRODUCTS, byId, catLabel } from '../data/catalog.js'
import { initLayout } from '../layout.js'
import { $, $id, esc } from '../lib/dom.js'
import { money } from '../lib/format.js'
import { pricing } from '../lib/pricing.js'
import { CATALOG_URL, HOME_URL, categoryUrl } from '../lib/urls.js'
import { addToCart } from '../store/cart.js'

initLayout()

const root = $id('product-root')
const product = byId.get(new URLSearchParams(location.search).get('id'))

function showNotFound() {
   document.title = 'Produto não encontrado | MegaStore'
   root.innerHTML = `
      <div class="empty">
         <h1>Produto não encontrado</h1>
         <p>O link pode estar errado ou o produto saiu do catálogo.</p>
         <a class="btn btn-primary" href="${CATALOG_URL}">Ver todos os produtos</a>
      </div>`
}

const breadcrumb = (p) => `
   <nav class="crumbs" aria-label="Você está em">
      <a href="${HOME_URL}">Início</a><span aria-hidden="true">/</span>
      <a href="${categoryUrl(p.category)}">${esc(catLabel(p.category))}</a><span aria-hidden="true">/</span>
      <span aria-current="page">${esc(p.name)}</span>
   </nav>`

const relatedSection = (related) =>
   related.length
      ? `<section class="section" aria-labelledby="related-title">
            <div class="section-head"><h2 class="h2" id="related-title">Veja também</h2></div>
            <div class="grid">${productGrid(related)}</div>
         </section>`
      : ''

function detailsTemplate(p, pr, related) {
   return `
      ${breadcrumb(p)}

      <div class="pdp">
         <div class="pdp-media">
            ${pr.discount ? `<span class="badge">-${pr.discount}%</span>` : ''}
            <img src="${p.image}" alt="${esc(p.name)}" width="500" height="500" />
         </div>

         <div class="pdp-info">
            <h1>${esc(p.name)}</h1>
            <p class="pdp-lead">${esc(p.short)}</p>

            <div class="pdp-price">
               ${pr.old ? `<s class="price-old">${money(pr.old)}</s>` : ''}
               <span class="price">${money(pr.price)}</span>
               <p class="installments">ou ${INSTALLMENTS}x de ${money(pr.installment)} sem juros</p>
               <p class="pix">${money(pr.pix)} no Pix (5% de desconto)</p>
            </div>

            <div class="pdp-buy">
               <div class="stepper" role="group" aria-label="Quantidade">
                  <button type="button" id="qty-dec" aria-label="Diminuir quantidade" disabled>&minus;</button>
                  <output id="qty" aria-live="polite">1</output>
                  <button type="button" id="qty-inc" aria-label="Aumentar quantidade">+</button>
               </div>
               <button class="btn btn-primary btn-lg" type="button" id="add-btn">Adicionar ao carrinho</button>
               <button class="btn btn-buy btn-lg" type="button" id="buy-btn">Comprar agora</button>
            </div>

            <p class="pdp-note">Este é um site ilustrativo: ao finalizar, nenhum pedido é criado e nada é cobrado.</p>

            <h2>Destaques</h2>
            <ul class="ticks">
               ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
         </div>
      </div>

      ${relatedSection(related)}`
}

/** Seletor de quantidade: devolve uma função que lê o valor atual. */
function bindQuantity() {
   let qty = 1
   const out = $id('qty')
   const dec = $id('qty-dec')
   const inc = $id('qty-inc')

   const paint = () => {
      out.textContent = qty
      dec.disabled = qty <= 1
      inc.disabled = qty >= PDP_MAX_QTY
   }
   dec.addEventListener('click', () => {
      qty = Math.max(1, qty - 1)
      paint()
   })
   inc.addEventListener('click', () => {
      qty = Math.min(PDP_MAX_QTY, qty + 1)
      paint()
   })
   return () => qty
}

function showProduct(p) {
   document.title = `${p.name} | MegaStore`
   $('meta[name="description"]').setAttribute(
      'content',
      `${p.name}: ${p.short} Loja ilustrativa.`
   )

   const related = PRODUCTS.filter(
      (item) => item.category === p.category && item.id !== p.id
   ).slice(0, 4)
   root.innerHTML = detailsTemplate(p, pricing(p), related)

   const getQty = bindQuantity()
   $id('add-btn').addEventListener('click', () => addToCart(p.id, getQty()))
   $id('buy-btn').addEventListener('click', () => {
      addToCart(p.id, getQty(), { silent: true })
      openCheckout()
   })
}

/* ---------- Início ---------- */

if (product) showProduct(product)
else showNotFound()
