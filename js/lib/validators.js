const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isEmail = (value) => EMAIL_RE.test(value.trim())

export const EMAIL_ERROR = 'Digite um e-mail válido, como nome@exemplo.com.'
