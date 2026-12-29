/*
 * Lógica pura do catálogo (sem DOM): estado vindo da URL, filtros,
 * busca sem acento e ordenação.
 */
import { catLabel, isCategory } from '../data/catalog.js'
import { pricing } from './pricing.js'

const MAX_QUERY_LENGTH = 80

export const SORTERS = {
   relevance: null,
   'price-asc': (a, b) => a.price - b.price,
   'price-desc': (a, b) => b.price - a.price,
   discount: (a, b) => pricing(b).discount - pricing(a).discount,
   name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
}

export const toNumber = (value) => {
   const n = parseFloat(value)
   return Number.isFinite(n) && n >= 0 ? n : null
}

const normalize = (text) =>
   text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

/** Lê os filtros dos parâmetros da URL, descartando valores inválidos. */
export function stateFromParams(params) {
   const sort = params.get('ordem') || 'relevance'
   return {
      cat: isCategory(params.get('cat')) ? params.get('cat') : '',
      q: (params.get('q') || '').trim().slice(0, MAX_QUERY_LENGTH),
      deals: params.get('oferta') === '1',
      min: toNumber(params.get('min')),
      max: toNumber(params.get('max')),
      sort: sort in SORTERS ? sort : 'relevance',
   }
}

/** Faz o caminho inverso: só grava o que difere do padrão. */
export function paramsFromState(state) {
   const params = new URLSearchParams()
   if (state.cat) params.set('cat', state.cat)
   if (state.q) params.set('q', state.q)
   if (state.deals) params.set('oferta', '1')
   if (state.min !== null) params.set('min', state.min)
   if (state.max !== null) params.set('max', state.max)
   if (state.sort !== 'relevance') params.set('ordem', state.sort)
   return params
}

export function matches(product, state) {
   if (state.cat && product.category !== state.cat) return false
   if (state.deals && !product.oldPrice) return false
   if (state.min !== null && product.price < state.min) return false
   if (state.max !== null && product.price > state.max) return false
   if (state.q) {
      const haystack = normalize(
         `${product.name} ${catLabel(product.category)} ${product.short}`
      )
      return normalize(state.q)
         .split(/\s+/)
         .every((word) => haystack.includes(word))
   }
   return true
}

export function filterAndSort(products, state) {
   const list = products.filter((p) => matches(p, state))
   const sorter = SORTERS[state.sort]
   if (sorter) list.sort(sorter)
   return list
}

export function titleFromState(state) {
   if (state.q) return `Resultados para “${state.q}”`
   if (state.deals) return 'Ofertas'
   if (state.cat) return catLabel(state.cat)
   return 'Todos os produtos'
}
