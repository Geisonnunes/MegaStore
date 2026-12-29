/* Rodapé do site. */
import { REPO_URL } from '../config.js'
import { CATEGORIES } from '../data/catalog.js'
import { $, esc } from '../lib/dom.js'
import { DEALS_URL, LOGIN_URL, categoryUrl } from '../lib/urls.js'
import { logo } from './logo.js'

export function renderFooter() {
   const mount = $('#site-footer')
   if (!mount) return

   const catLinks = CATEGORIES.map(
      (c) => `<li><a href="${categoryUrl(c.id)}">${esc(c.label)}</a></li>`
   ).join('')

   mount.innerHTML = `
      <footer class="site-footer">
         <div class="footer-main">
            <div class="wrap footer-grid">
               <div>
                  ${logo()}
                  <p>Loja fictícia de tecnologia, criada como projeto de portfólio. Produtos, preços e promoções são apenas demonstração.</p>
               </div>
               <div>
                  <h2>Categorias</h2>
                  <ul>${catLinks}</ul>
               </div>
               <div>
                  <h2>Minha conta</h2>
                  <ul>
                     <li><a href="${LOGIN_URL}">Entrar</a></li>
                     <li><a href="${LOGIN_URL}">Criar conta</a></li>
                     <li><a href="${DEALS_URL}">Ofertas</a></li>
                  </ul>
               </div>
               <div>
                  <h2>Projeto</h2>
                  <ul>
                     <li><a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">Código no GitHub</a></li>
                  </ul>
               </div>
            </div>
         </div>
         <div class="footer-bottom">
            <div class="wrap">
               <p>© 2024 MegaStore, projeto de Geison Nunes. Site ilustrativo: nenhuma compra é real, os preços podem mudar a qualquer momento.</p>
            </div>
         </div>
      </footer>`
}
