/* Aviso rápido no canto da tela ("X foi para o carrinho"). */
import { $, esc } from '../lib/dom.js'

const VISIBLE_MS = 3800
let timer

export function mountToast() {
   const el = document.createElement('div')
   el.className = 'toast'
   el.id = 'toast'
   el.setAttribute('role', 'status')
   el.setAttribute('aria-live', 'polite')
   document.body.append(el)
}

export function showToast(message) {
   const el = $('#toast')
   if (!el) return
   el.innerHTML = `<span>${esc(message)}</span><button class="link-btn" type="button" data-open-cart>Ver carrinho</button>`
   el.classList.add('is-visible')
   clearTimeout(timer)
   timer = setTimeout(() => el.classList.remove('is-visible'), VISIBLE_MS)
}

export function hideToast() {
   const el = $('#toast')
   if (el) el.classList.remove('is-visible')
}
