/* Newsletter ilustrativa: valida o e-mail, mas não envia nem guarda nada. */
import { EMAIL_ERROR, isEmail } from '../lib/validators.js'

export function initNewsletter(form, input, status) {
   form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (!isEmail(input.value)) {
         status.textContent = EMAIL_ERROR
         input.focus()
         return
      }
      form.reset()
      status.textContent =
         'Site ilustrativo: nenhum e-mail foi cadastrado nem enviado.'
   })
}
