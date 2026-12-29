/* Modal do "Finalizar compra": avisa que o site é ilustrativo. */
import { $, esc } from '../lib/dom.js'
import { money } from '../lib/format.js'
import { cartSubtotal, getLines, isEmpty } from '../store/cart.js'
import { openLayer } from './layers.js'

export function mountCheckoutModal() {
   const layer = document.createElement('div')
   layer.className = 'layer layer-center'
   layer.id = 'checkout-layer'
   layer.hidden = true
   layer.innerHTML = `
      <div class="layer-scrim" data-close></div>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title" tabindex="-1">
         <button class="icon-btn modal-close" type="button" data-close aria-label="Fechar aviso">&times;</button>
         <span class="modal-mark">Site ilustrativo</span>
         <h2 id="checkout-title">Aqui termina a demonstração</h2>
         <p>A MegaStore é um projeto de portfólio. Nenhum pedido foi feito, nenhum pagamento foi cobrado e nada será enviado para você.</p>
         <p>Você não precisa informar dados pessoais nem de cartão.</p>
         <ul class="modal-summary" id="checkout-summary"></ul>
         <div class="modal-actions">
            <button class="btn btn-primary" type="button" data-close>Voltar para a loja</button>
            <button class="btn btn-outline" type="button" data-clear-cart>Esvaziar carrinho</button>
         </div>
      </div>`
   document.body.append(layer)
}

function renderSummary() {
   const list = $('#checkout-summary')
   if (!list) return
   if (isEmpty()) {
      list.innerHTML =
         '<li><span>Seu carrinho está vazio.</span><span></span></li>'
      return
   }
   list.innerHTML =
      getLines()
         .map(
            ({ qty, product: p }) =>
               `<li><span>${qty}× ${esc(p.name)}</span><span>${money(p.price * qty)}</span></li>`
         )
         .join('') +
      `<li class="sum-total"><span>Total</span><span>${money(cartSubtotal())}</span></li>`
}

export function openCheckout() {
   renderSummary()
   openLayer($('#checkout-layer'))
}
