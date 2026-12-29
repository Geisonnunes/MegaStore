/* Cartão de produto usado na home, no catálogo e em "Veja também". */
import { INSTALLMENTS } from '../config.js'
import { esc } from '../lib/dom.js'
import { money } from '../lib/format.js'
import { icon } from '../lib/icons.js'
import { pricing } from '../lib/pricing.js'
import { productUrl } from '../lib/urls.js'

export function productCard(product) {
   const pr = pricing(product)
   return `
      <article class="card">
         ${pr.discount ? `<span class="badge">-${pr.discount}%</span>` : ''}
         <a class="card-media" href="${productUrl(product.id)}" tabindex="-1" aria-hidden="true">
            <img src="${product.image}" alt="" width="500" height="500" loading="lazy" decoding="async" />
         </a>
         <div class="card-body">
            <h3 class="card-title"><a href="${productUrl(product.id)}">${esc(product.name)}</a></h3>
            <div class="card-price">
               ${pr.old ? `<s class="price-old">${money(pr.old)}</s>` : '<span class="price-old">&nbsp;</span>'}
               <span class="price">${money(pr.price)}</span>
               <p class="installments">ou ${INSTALLMENTS}x de ${money(pr.installment)} sem juros</p>
               <p class="pix">${money(pr.pix)} no Pix</p>
            </div>
            <button class="btn btn-buy btn-block" type="button" data-add="${product.id}">${icon('cart', 18)}Comprar</button>
         </div>
      </article>`
}

export const productGrid = (products) => products.map(productCard).join('')
