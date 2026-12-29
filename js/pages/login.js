/* Login ilustrativo: valida os campos, mas não envia nem guarda nada. */
import { initLayout } from '../layout.js'
import { $id } from '../lib/dom.js'
import { EMAIL_ERROR, isEmail } from '../lib/validators.js'

initLayout()

const MIN_PASSWORD = 6

const tabs = [$id('tab-login'), $id('tab-register')]
const panels = [$id('panel-login'), $id('panel-register')]
const result = $id('auth-result')

/* ---------- Abas ---------- */

function selectTab(index, { focus = false } = {}) {
   tabs.forEach((tab, i) => {
      const active = i === index
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      panels[i].hidden = !active
   })
   result.hidden = true
   if (focus) tabs[index].focus()
}

tabs.forEach((tab, i) => {
   tab.addEventListener('click', () => selectTab(i))
   tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
         event.preventDefault()
         selectTab(1 - i, { focus: true })
      }
   })
})

/* ---------- Validação ---------- */

function setError(input, message) {
   const error = $id(`${input.id}-error`)
   error.hidden = !message
   error.textContent = message || ''
   if (message) {
      input.setAttribute('aria-invalid', 'true')
      input.setAttribute('aria-describedby', error.id)
   } else {
      input.removeAttribute('aria-invalid')
      input.removeAttribute('aria-describedby')
   }
   return !message
}

const checkEmail = (input) =>
   setError(input, isEmail(input.value) ? '' : EMAIL_ERROR)

const checkPassword = (input) =>
   setError(
      input,
      input.value.length >= MIN_PASSWORD
         ? ''
         : `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`
   )

const checkName = (input) =>
   setError(input, input.value.trim() ? '' : 'Digite seu nome completo.')

function showResult(message) {
   $id('auth-result-text').textContent = message
   result.hidden = false
}

/** checks: [[campo, função de validação], ...] */
function handleForm(form, checks, successMessage) {
   form.addEventListener('submit', (event) => {
      event.preventDefault()
      // map (e não every) para validar e marcar todos os campos de uma vez
      const valid = checks.map(([input, check]) => check(input)).every(Boolean)
      if (valid) {
         form.reset()
         showResult(successMessage)
      } else {
         result.hidden = true
         form.querySelector('[aria-invalid="true"]').focus()
      }
   })
}

handleForm(
   $id('panel-login'),
   [
      [$id('login-email'), checkEmail],
      [$id('login-pass'), checkPassword],
   ],
   'Os dados estão no formato certo, mas não existe conta real aqui. Nada foi enviado ou salvo.'
)

handleForm(
   $id('panel-register'),
   [
      [$id('reg-name'), checkName],
      [$id('reg-email'), checkEmail],
      [$id('reg-pass'), checkPassword],
   ],
   'Nenhuma conta foi criada e nenhum dado foi enviado ou salvo.'
)
