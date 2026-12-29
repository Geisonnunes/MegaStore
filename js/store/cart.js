/*
 * Carrinho: estado, persistência (localStorage) e avisos de mudança.
 * Não conhece o DOM. Quem desenha o carrinho assina com subscribe().
 */
import { CART_KEY, MAX_QTY } from '../config.js'
import { byId } from '../data/catalog.js'

let items = load()
const listeners = new Set()

function load() {
   try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
      if (!Array.isArray(raw)) return []
      return raw
         .filter(
            (item) =>
               item &&
               byId.has(item.id) &&
               Number.isInteger(item.qty) &&
               item.qty > 0
         )
         .map((item) => ({ id: item.id, qty: Math.min(item.qty, MAX_QTY) }))
   } catch {
      return []
   }
}

function save() {
   try {
      localStorage.setItem(CART_KEY, JSON.stringify(items))
   } catch {
      /* modo privado ou storage cheio: o carrinho continua valendo na sessão */
   }
}

/**
 * Chama fn(tipo, detalhe) a cada mudança.
 * Tipos: 'add' (detalhe: { product, silent }), 'update' e 'sync' (outra aba).
 */
export function subscribe(fn) {
   listeners.add(fn)
   return () => listeners.delete(fn)
}

function emit(type, detail) {
   listeners.forEach((fn) => fn(type, detail))
}

function commit(type, detail) {
   save()
   emit(type, detail)
}

/** Linhas do carrinho já com o produto: [{ id, qty, product }]. */
export const getLines = () =>
   items.map((item) => ({ ...item, product: byId.get(item.id) }))

export const getQty = (id) => (items.find((i) => i.id === id) || { qty: 0 }).qty

export const isEmpty = () => items.length === 0

export const cartCount = () => items.reduce((sum, i) => sum + i.qty, 0)

export const cartSubtotal = () =>
   items.reduce((sum, i) => sum + byId.get(i.id).price * i.qty, 0)

export function addToCart(id, qty = 1, { silent = false } = {}) {
   const product = byId.get(id)
   if (!product) return
   const line = items.find((i) => i.id === id)
   if (line) line.qty = Math.min(line.qty + qty, MAX_QTY)
   else items.push({ id, qty: Math.min(qty, MAX_QTY) })
   commit('add', { product, silent })
}

export function setQty(id, qty) {
   const line = items.find((i) => i.id === id)
   if (!line) return
   line.qty = Math.max(1, Math.min(qty, MAX_QTY))
   commit('update')
}

export function removeFromCart(id) {
   items = items.filter((i) => i.id !== id)
   commit('update')
}

export function clearCart() {
   items = []
   commit('update')
}

// Outra aba mudou o carrinho
window.addEventListener('storage', (event) => {
   if (event.key === CART_KEY) {
      items = load()
      emit('sync')
   }
})
