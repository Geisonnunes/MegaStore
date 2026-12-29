/*
 * Ações globais por data-attribute: qualquer página pode ter um botão
 * [data-add="id"], [data-open-cart] etc. sem escrever JavaScript próprio.
 */
import { closeLayer } from './components/layers.js'
import { openCart } from './components/cart-drawer.js'
import { openCheckout } from './components/checkout-modal.js'
import { hideToast } from './components/toast.js'
import {
   addToCart,
   clearCart,
   getQty,
   removeFromCart,
   setQty,
} from './store/cart.js'

const SELECTOR = [
   '[data-add]',
   '[data-inc]',
   '[data-dec]',
   '[data-remove]',
   '[data-open-cart]',
   '[data-close]',
   '[data-checkout]',
   '[data-clear-cart]',
].join(',')

export function initActions() {
   document.addEventListener('click', (event) => {
      const target = event.target.closest(SELECTOR)
      if (!target) return
      const { dataset } = target

      if (dataset.add) {
         addToCart(dataset.add)
      } else if (dataset.inc || dataset.dec) {
         const id = dataset.inc || dataset.dec
         const qty = getQty(id)
         if (qty) setQty(id, qty + (dataset.inc ? 1 : -1))
      } else if (dataset.remove) {
         removeFromCart(dataset.remove)
      } else if (target.hasAttribute('data-open-cart')) {
         hideToast()
         openCart()
      } else if (target.hasAttribute('data-checkout')) {
         openCheckout()
      } else if (target.hasAttribute('data-clear-cart')) {
         clearCart()
         closeLayer()
      } else if (target.hasAttribute('data-close')) {
         closeLayer()
      }
   })
}
