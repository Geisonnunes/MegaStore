/* Atalhos de DOM e escape de HTML. */

export const $ = (selector, root = document) => root.querySelector(selector)
export const $id = (id) => document.getElementById(id)

const ESCAPES = {
   '&': '&amp;',
   '<': '&lt;',
   '>': '&gt;',
   '"': '&quot;',
   "'": '&#39;',
}

/** Todo texto vindo de dados e colocado em innerHTML passa por aqui. */
export const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESCAPES[c])
