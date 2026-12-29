/* Menu "Todas as categorias": abre no clique; fecha com clique fora, Esc ou ao sair o foco. */
import { $ } from '../lib/dom.js'

export function initCategoriesMenu() {
   const menu = $('#cats-menu')
   const btn = $('#cats-btn')
   const panel = $('#mega')
   if (!menu || !btn || !panel) return

   const setOpen = (open) => {
      panel.hidden = !open
      btn.setAttribute('aria-expanded', String(open))
   }

   btn.addEventListener('click', () => setOpen(panel.hidden))

   menu.addEventListener('focusout', (event) => {
      if (!menu.contains(event.relatedTarget)) setOpen(false)
   })

   document.addEventListener('click', (event) => {
      if (!panel.hidden && !event.target.closest('#mega, #cats-btn')) {
         setOpen(false)
      }
   })

   document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) {
         setOpen(false)
         btn.focus()
      }
   })
}
