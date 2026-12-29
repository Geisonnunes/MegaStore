/*
 * Camadas sobrepostas (gaveta do carrinho e modal): uma aberta por vez,
 * foco preso dentro dela, Esc fecha e o foco volta para quem abriu.
 */
import { $ } from '../lib/dom.js'

const TRANSITION_MS = 260
const FOCUSABLE =
   'a[href], button:not(:disabled), input, select, [tabindex="0"]'

let activeLayer = null
let returnFocusTo = null

function hideLayer(layer) {
   layer.classList.remove('is-open')
   setTimeout(() => {
      if (!layer.classList.contains('is-open')) layer.hidden = true
   }, TRANSITION_MS)
}

export function openLayer(layer) {
   if (activeLayer === layer) return
   if (activeLayer) hideLayer(activeLayer)
   else returnFocusTo = document.activeElement
   activeLayer = layer
   layer.hidden = false
   document.body.classList.add('layer-open')
   requestAnimationFrame(() => layer.classList.add('is-open'))
   $('[role="dialog"]', layer).focus()
}

export function closeLayer() {
   if (!activeLayer) return
   hideLayer(activeLayer)
   activeLayer = null
   document.body.classList.remove('layer-open')
   if (returnFocusTo && returnFocusTo.focus) returnFocusTo.focus()
   returnFocusTo = null
}

function trapFocus(event) {
   if (event.key !== 'Tab' || !activeLayer) return
   const focusable = [...activeLayer.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.offsetParent !== null
   )
   if (!focusable.length) return
   const first = focusable[0]
   const last = focusable[focusable.length - 1]
   if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
   } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
   }
}

export function initLayers() {
   document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeLayer()
      else trapFocus(event)
   })
}
