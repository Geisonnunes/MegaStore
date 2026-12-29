/* Cabeçalho: aviso de site ilustrativo, logo, busca, carrinho e barra de categorias. */
import { REPO_URL } from '../config.js'
import { CATEGORIES, catCount } from '../data/catalog.js'
import { $, esc } from '../lib/dom.js'
import { icon } from '../lib/icons.js'
import { CATALOG_URL, DEALS_URL, LOGIN_URL, categoryUrl } from '../lib/urls.js'
import { initCategoriesMenu } from './categories-menu.js'
import { logo } from './logo.js'

/** O que o cabeçalho precisa saber da URL para marcar o item atual e preencher a busca. */
function readContext() {
   const params = new URLSearchParams(location.search)
   const inCatalog = document.body.dataset.page === 'catalog'
   return {
      currentCat: inCatalog ? params.get('cat') : null,
      isDeals: inCatalog && params.get('oferta') === '1',
      query: inCatalog ? params.get('q') || '' : '',
   }
}

const current = (active) => (active ? ' aria-current="page"' : '')

const catBarLink = (cat, ctx) => `
   <li><a class="cat-link" href="${categoryUrl(cat.id)}"${current(ctx.currentCat === cat.id)}>${icon(cat.id, 26)}<span>${esc(cat.label)}</span></a></li>`

const megaLink = (cat) =>
   `<a href="${categoryUrl(cat.id)}">${esc(cat.label)}<small>${catCount(cat.id)}</small></a>`

export function renderHeader() {
   const mount = $('#site-header')
   if (!mount) return
   const ctx = readContext()

   mount.innerHTML = `
      <div class="notice-bar" role="note">
         <strong>Site ilustrativo.</strong> Nenhuma compra é real e nenhum pagamento é processado.
      </div>
      <header class="site-header">
         <div class="wrap header-top">
            ${logo()}
            <nav class="top-links" aria-label="Atalhos">
               <a href="${DEALS_URL}">Ofertas</a>
               <a href="${CATALOG_URL}">Todos os produtos</a>
               <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">Sobre o projeto</a>
            </nav>
            <div class="header-right">
               <a class="header-account" href="${LOGIN_URL}" aria-label="Entrar ou criar conta">${icon('user', 26)}<span>Entrar</span></a>
               <button class="cart-block" type="button" data-open-cart id="cart-button">
                  <span class="cart-icon">${icon('cart', 28)}<span class="cart-count" id="cart-count">0</span></span>
                  <span>Meu carrinho<small id="cart-sub">R$ 0,00</small></span>
               </button>
            </div>
         </div>
         <div class="wrap header-search">
            <div class="cats-menu" id="cats-menu">
               <button class="cats-btn" type="button" id="cats-btn" aria-expanded="false" aria-controls="mega">${icon('menu', 22)}<span>Todas as categorias</span></button>
               <nav class="mega" id="mega" aria-label="Todas as categorias" hidden>
                  ${CATEGORIES.map(megaLink).join('')}
                  <a href="${CATALOG_URL}">Ver todos os produtos</a>
               </nav>
            </div>
            <form class="search" action="${CATALOG_URL}" method="get" role="search">
               <label class="sr-only" for="site-search">Buscar produtos</label>
               <input id="site-search" name="q" type="search" placeholder="Busque o que você está procurando..." value="${esc(ctx.query)}" autocomplete="off" />
               <button type="submit" aria-label="Buscar">${icon('search', 22)}</button>
            </form>
         </div>
         <nav class="cat-bar on-dark" aria-label="Categorias">
            <div class="wrap">
               <ul class="cat-list">
                  ${CATEGORIES.map((cat) => catBarLink(cat, ctx)).join('')}
                  <li><a class="cat-link" href="${DEALS_URL}"${current(ctx.isDeals)}>${icon('deals', 26)}<span>Ofertas</span></a></li>
               </ul>
            </div>
         </nav>
      </header>`

   initCategoriesMenu()
}
