/*
 * Estrutura comum a todas as páginas: cabeçalho, rodapé, carrinho, modal e aviso.
 * Cada página chama initLayout() uma vez, antes do seu próprio código.
 */
import { initActions } from './actions.js'
import { bumpCartBadge, renderCartBadge } from './components/cart-badge.js'
import { mountCartDrawer, renderCartDrawer } from './components/cart-drawer.js'
import { mountCheckoutModal } from './components/checkout-modal.js'
import { renderFooter } from './components/footer.js'
import { renderHeader } from './components/header.js'
import { initLayers } from './components/layers.js'
import { mountToast, showToast } from './components/toast.js'
import { subscribe } from './store/cart.js'

export function initLayout() {
   renderHeader()
   renderFooter()
   mountCartDrawer()
   mountCheckoutModal()
   mountToast()
   initLayers()
   initActions()

   // O carrinho avisa; cada peça de interface se redesenha sozinha.
   subscribe((type, detail) => {
      renderCartBadge()
      renderCartDrawer()
      if (type === 'add') {
         bumpCartBadge()
         if (!detail.silent) {
            showToast(`${detail.product.name} foi para o carrinho`)
         }
      }
   })

   renderCartBadge()
   renderCartDrawer()
}
