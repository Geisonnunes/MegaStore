/* Contador e subtotal do botão "Meu carrinho" no cabeçalho. */
import { $ } from '../lib/dom.js'
import { money, plural } from '../lib/format.js'
import { cartCount, cartSubtotal } from '../store/cart.js'

export function renderCartBadge() {
   const badge = $('#cart-count')
   if (!badge) return
   const count = cartCount()
   const subtotal = money(cartSubtotal())
   badge.textContent = count
   $('#cart-sub').textContent = subtotal
   $('#cart-button').setAttribute(
      'aria-label',
      `Abrir carrinho, ${plural(count, 'item', 'itens')}, total ${subtotal}`
   )
}

/** Reinicia a animação do contador. */
export function bumpCartBadge() {
   const badge = $('#cart-count')
   if (!badge) return
   badge.classList.remove('bump')
   void badge.offsetWidth
   badge.classList.add('bump')
}
