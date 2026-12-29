/* Catálogo: categoria, busca, ofertas, faixa de preço e ordenação. O estado fica na URL. */
import { productGrid } from '../components/product-card.js'
import { CATEGORIES, PRODUCTS, catCount } from '../data/catalog.js'
import { initLayout } from '../layout.js'
import { $id, esc } from '../lib/dom.js'
import { plural } from '../lib/format.js'
import {
   filterAndSort,
   paramsFromState,
   stateFromParams,
   titleFromState,
   toNumber,
} from '../lib/catalog-query.js'

initLayout()

const state = stateFromParams(new URLSearchParams(location.search))

function syncUrl() {
   const qs = paramsFromState(state).toString()
   history.replaceState(null, '', qs ? `?${qs}` : location.pathname)
}

function renderCategoryFilters() {
   const entries = [
      { id: '', label: 'Todas', total: PRODUCTS.length },
      ...CATEGORIES.map((c) => ({
         id: c.id,
         label: c.label,
         total: catCount(c.id),
      })),
   ]
   $id('cat-filters').innerHTML = entries
      .map(
         (c) =>
            `<button class="filter-link" type="button" data-cat="${c.id}" aria-pressed="${state.cat === c.id}"><span>${esc(c.label)}</span><small>${c.total}</small></button>`
      )
      .join('')
}

const emptyTemplate = () => `
   <div class="empty">
      <h2>Nenhum produto encontrado</h2>
      <p>Tente outra palavra, outra faixa de preço ou limpe os filtros.</p>
      <button class="btn btn-primary" type="button" data-reset>Limpar filtros</button>
   </div>`

function render() {
   const list = filterAndSort(PRODUCTS, state)
   const title = titleFromState(state)

   $id('catalog-title').textContent = title
   $id('crumb-current').textContent = title
   document.title = `${title} | MegaStore`
   $id('result-count').textContent =
      plural(list.length, 'produto', 'produtos') +
      (list.length === 1 ? ' encontrado' : ' encontrados')

   const grid = $id('catalog-grid')
   grid.style.display = list.length ? '' : 'block'
   grid.innerHTML = list.length ? productGrid(list) : emptyTemplate()

   $id('sort').value = state.sort
   document.querySelectorAll('.filter-link').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.cat === state.cat))
   })
   syncUrl()
}

function resetFilters() {
   Object.assign(state, { cat: '', q: '', deals: false, min: null, max: null })
   $id('price-min').value = ''
   $id('price-max').value = ''
   const search = $id('site-search')
   if (search) search.value = ''
   render()
}

function onPriceChange() {
   state.min = toNumber($id('price-min').value)
   state.max = toNumber($id('price-max').value)
   render()
}

$id('cat-filters').addEventListener('click', (event) => {
   const btn = event.target.closest('.filter-link')
   if (!btn) return
   state.cat = btn.dataset.cat
   state.deals = false
   render()
})

$id('sort').addEventListener('change', (event) => {
   state.sort = event.target.value
   render()
})

$id('price-min').addEventListener('input', onPriceChange)
$id('price-max').addEventListener('input', onPriceChange)
$id('clear-filters').addEventListener('click', resetFilters)
$id('catalog-grid').addEventListener('click', (event) => {
   if (event.target.closest('[data-reset]')) resetFilters()
})

$id('price-min').value = state.min ?? ''
$id('price-max').value = state.max ?? ''
renderCategoryFilters()
render()
