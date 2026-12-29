import { INSTALLMENTS, PIX_DISCOUNT } from '../config.js'

/** Valores derivados do preço de um produto. */
export function pricing(product) {
   const discount = product.oldPrice
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0
   return {
      price: product.price,
      old: product.oldPrice || null,
      discount,
      pix: product.price * (1 - PIX_DISCOUNT),
      installment: product.price / INSTALLMENTS,
   }
}

export const pixPrice = (value) => value * (1 - PIX_DISCOUNT)
