/* Consultas sobre o catálogo (dados em products.js). */
import { CATEGORIES, PRODUCTS } from './products.js'

export { CATEGORIES, PRODUCTS }

export const byId = new Map(PRODUCTS.map((p) => [p.id, p]))

export const catLabel = (id) =>
   (CATEGORIES.find((c) => c.id === id) || {}).label || ''

export const catCount = (id) => PRODUCTS.filter((p) => p.category === id).length

export const isCategory = (id) => CATEGORIES.some((c) => c.id === id)
