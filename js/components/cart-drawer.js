/* Gaveta do carrinho: markup, desenho das linhas e abertura. */
import { FREE_SHIPPING_FROM, MAX_QTY } from '../config.js'
import { $, esc } from '../lib/dom.js'
import { money } from '../lib/format.js'
import { pixPrice } from '../lib/pricing.js'
import { CATALOG_URL, productUrl } from '../lib/urls.js'
import { cartSubtotal, getLines, isEmpty } from '../store/cart.js'
import { openLayer } from './layers.js'

export function mountCartDrawer() {
   const layer = document.createElement('div')
   layer.className = 'layer'
   layer.id = 'cart-layer'
   layer.hidden = true
   layer.innerHTML = `
      <div class="layer-scrim" data-close></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabindex="-1">
         <div class="drawer-head">
            <h2 id="drawer-title">Meu carrinho</h2>
            <button class="icon-btn" type="button" data-close aria-label="Fechar carrinho">&times;</button>
         </div>
         <div class="shipping" id="drawer-shipping"></div>
         <div class="drawer-body" id="drawer-body"></div>
         <div class="drawer-foot" id="drawer-foot"></div>
      </aside>`
   document.body.append(layer)
}

export const openCart = () => openLayer($('#cart-layer'))

const emptyTemplate = () => `
   <div class="drawer-empty">
      <h3>Seu carrinho está vazio</h3>
      <p>Escolha um produto e ele aparece aqui.</p>
      <a class="btn btn-primary" href="${CATALOG_URL}">Ver produtos</a>
   </div>`

const shippingTemplate = (subtotal) => {
   const missing = FREE_SHIPPING_FROM - subtotal
   const percent = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100)
   const message =
      missing > 0
         ? `Faltam <strong>${money(missing)}</strong> para o frete grátis.`
         : '<strong>Você ganhou frete grátis.</strong>'
   return `${message}<div class="shipping-bar" aria-hidden="true"><i style="width:${percent}%"></i></div>`
}

const lineTemplate = ({ qty, product: p }) => `
   <li class="line">
      <a class="line-img" href="${productUrl(p.id)}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="72" height="72" /></a>
      <div>
         <a class="line-name" href="${productUrl(p.id)}">${esc(p.name)}</a>
         <p class="line-unit">${money(p.price)} cada</p>
         <div class="stepper" role="group" aria-label="Quantidade de ${esc(p.name)}">
            <button type="button" data-dec="${p.id}" aria-label="Diminuir quantidade"${qty <= 1 ? ' disabled' : ''}>&minus;</button>
            <output>${qty}</output>
            <button type="button" data-inc="${p.id}" aria-label="Aumentar quantidade"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
         </div>
      </div>
      <div class="line-side">
         <span class="line-total">${money(p.price * qty)}</span>
         <button class="link-btn" type="button" data-remove="${p.id}" aria-label="Remover ${esc(p.name)}">Remover</button>
      </div>
   </li>`

const footTemplate = (subtotal) => `
   <div class="cart-total"><span>Total</span><strong>${money(subtotal)}</strong></div>
   <p class="cart-pix">ou ${money(pixPrice(subtotal))} no Pix</p>
   <button class="btn btn-buy btn-lg btn-block" type="button" data-checkout>Finalizar compra</button>
   <button class="btn btn-outline btn-block" type="button" data-close>Continuar comprando</button>`

export function renderCartDrawer() {
   const body = $('#drawer-body')
   if (!body) return
   const shipping = $('#drawer-shipping')
   const foot = $('#drawer-foot')

   if (isEmpty()) {
      shipping.hidden = true
      foot.hidden = true
      body.innerHTML = emptyTemplate()
      return
   }

   const subtotal = cartSubtotal()
   shipping.hidden = false
   shipping.innerHTML = shippingTemplate(subtotal)
   body.innerHTML = `<ul>${getLines().map(lineTemplate).join('')}</ul>`
   foot.hidden = false
   foot.innerHTML = footTemplate(subtotal)
}
