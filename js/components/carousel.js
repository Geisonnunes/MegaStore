/*
 * Carrossel de banners em tela cheia.
 * Acessível: slides inativos ficam inert, troca automática pausável,
 * respeita prefers-reduced-motion e aceita deslizar no celular.
 */
import { byId } from '../data/catalog.js'
import { esc } from '../lib/dom.js'
import { money } from '../lib/format.js'
import { pricing } from '../lib/pricing.js'
import { productUrl } from '../lib/urls.js'

const AUTOPLAY_MS = 6000
const SWIPE_MIN_PX = 50

const chevron = (d) =>
   `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const CHEVRON_LEFT = chevron('m15 5-7 7 7 7')
const CHEVRON_RIGHT = chevron('m9 5 7 7-7 7')
const PAUSE_ICON =
   '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="1.5" y="1" width="3" height="10"/><rect x="7.5" y="1" width="3" height="10"/></svg>'
const PLAY_ICON =
   '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2.5 1v10l8-5z"/></svg>'

function slideTemplate(slide, i, total) {
   const product = byId.get(slide.id)
   const pr = pricing(product)
   return `
      <div class="slide slide-${slide.tone}" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${total}">
         <div class="wrap slide-inner">
            <div class="slide-copy">
               <h2>${esc(slide.title)}</h2>
               <p>${esc(slide.text)}</p>
               <div class="slide-price">
                  <span class="price">${money(pr.price)}</span>
                  ${pr.old ? `<s class="price-old">${money(pr.old)}</s>` : ''}
               </div>
               <a class="btn btn-buy btn-lg" href="${productUrl(product.id)}">${esc(slide.cta)}</a>
            </div>
            <div class="slide-art">
               <img class="slide-img" src="${product.image}" alt="${esc(slide.alt)}" width="${slide.w}" height="${slide.h}" ${i ? 'loading="lazy"' : ''} />
            </div>
         </div>
      </div>`
}

/** slides: [{ id, tone, title, text, cta, alt, w, h }] (id é o do produto). */
export function createCarousel(root, slides) {
   const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
   ).matches

   root.innerHTML = `
      <div class="slides">
         ${slides.map((s, i) => slideTemplate(s, i, slides.length)).join('')}
      </div>
      <button class="carousel-btn carousel-prev" type="button" aria-label="Banner anterior">${CHEVRON_LEFT}</button>
      <button class="carousel-btn carousel-next" type="button" aria-label="Próximo banner">${CHEVRON_RIGHT}</button>
      <div class="carousel-nav">
         ${slides
            .map(
               (_, i) =>
                  `<button class="carousel-dot" type="button" data-slide="${i}" aria-label="Ir para o banner ${i + 1}"></button>`
            )
            .join('')}
         <button class="carousel-pause" type="button"></button>
      </div>`

   const track = root.querySelector('.slides')
   const slideEls = [...track.children]
   const dots = [...root.querySelectorAll('.carousel-dot')]
   const pauseBtn = root.querySelector('.carousel-pause')
   let index = 0
   let timer = null
   let userPaused = reduceMotion

   function go(n) {
      index = (n + slideEls.length) % slideEls.length
      track.style.transform = `translateX(${-index * 100}%)`
      slideEls.forEach((el, i) => {
         el.inert = i !== index
         el.setAttribute('aria-hidden', String(i !== index))
      })
      dots.forEach((dot, i) =>
         dot.setAttribute('aria-current', String(i === index))
      )
   }

   function paintPause() {
      pauseBtn.innerHTML = userPaused ? PLAY_ICON : PAUSE_ICON
      pauseBtn.setAttribute(
         'aria-label',
         userPaused ? 'Retomar a troca automática' : 'Pausar a troca automática'
      )
      track.setAttribute('aria-live', userPaused ? 'polite' : 'off')
   }

   function stop() {
      clearInterval(timer)
      timer = null
   }

   function start() {
      stop()
      if (!userPaused && slideEls.length > 1) {
         timer = setInterval(() => go(index + 1), AUTOPLAY_MS)
      }
   }

   const goAndRestart = (n) => {
      go(n)
      start()
   }

   root
      .querySelector('.carousel-prev')
      .addEventListener('click', () => goAndRestart(index - 1))
   root
      .querySelector('.carousel-next')
      .addEventListener('click', () => goAndRestart(index + 1))
   dots.forEach((dot) =>
      dot.addEventListener('click', () =>
         goAndRestart(Number(dot.dataset.slide))
      )
   )
   pauseBtn.addEventListener('click', () => {
      userPaused = !userPaused
      paintPause()
      start()
   })

   root.addEventListener('mouseenter', stop)
   root.addEventListener('mouseleave', start)
   root.addEventListener('focusin', stop)
   root.addEventListener('focusout', start)

   // Deslizar no celular
   let touchX = null
   root.addEventListener(
      'touchstart',
      (event) => {
         touchX = event.touches[0].clientX
      },
      { passive: true }
   )
   root.addEventListener('touchend', (event) => {
      if (touchX === null) return
      const dx = event.changedTouches[0].clientX - touchX
      touchX = null
      if (Math.abs(dx) > SWIPE_MIN_PX) goAndRestart(index + (dx < 0 ? 1 : -1))
   })

   go(0)
   paintPause()
   start()
}
