/* Endereços internos do site. */

export const HOME_URL = 'index.html'
export const CATALOG_URL = 'produtos.html'
export const DEALS_URL = 'produtos.html?oferta=1'
export const LOGIN_URL = 'Login.html'

export const productUrl = (id) => `produto.html?id=${encodeURIComponent(id)}`
export const categoryUrl = (id) => `produtos.html?cat=${encodeURIComponent(id)}`
