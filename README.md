# MegaStore

Loja virtual **ilustrativa** de tecnologia (notebooks, celulares, consoles e setup gamer), feita em HTML, CSS e JavaScript puros, sem framework e sem back-end.

**Demonstração:** https://geisonnunes.github.io/MegaStore/

> Este é um projeto de portfólio. Nenhuma compra é real, nenhum pagamento é processado e nenhum dado é enviado ou salvo em servidor.

## O que o site faz

- **Início** com destaque, categorias, ofertas da semana e mais procurados.
- **Catálogo** com busca, filtro por categoria, ofertas e ordenação. Os filtros ficam na URL, então dá para compartilhar o link.
- **Página de produto** com preço, parcelamento, preço no Pix, quantidade e produtos relacionados.
- **Carrinho lateral** com quantidades, remoção, total e barra de frete grátis. O carrinho fica salvo no navegador (`localStorage`) e vale entre as páginas.
- **Finalizar compra** exibe um aviso de que o site é ilustrativo, junto com o resumo do pedido.
- **Entrar / criar conta** com validação dos campos. Não existe conta real.

## Estrutura

```
index.html        página inicial
produtos.html     catálogo
produto.html      detalhe do produto (?id=...)
Login.html        entrar / criar conta
css/style.css     sistema de design
js/pages/         um arquivo por página (home, catalog, product, login)
js/layout.js      monta o que é comum a todas as páginas
js/actions.js     botões por data-attribute (data-add, data-open-cart...)
js/components/    peças isoladas: header, footer, carousel, cart-drawer, product-card...
js/store/cart.js  estado do carrinho (sem DOM; a interface assina as mudanças)
js/lib/           funções puras: formatação, preços, URLs, filtros do catálogo
js/data/          catálogo (products.js) e consultas sobre ele
js/config.js      constantes (frete grátis, Pix, parcelas...)
img/              imagens dos produtos
```

Para adicionar um produto, edite apenas `js/data/products.js`. Preços são números (`879.9`), não texto.

## Como rodar localmente

Precisa do [Node.js](https://nodejs.org) 20.19 ou mais novo.

```
npm install
npm run dev
```

O JavaScript usa módulos nativos (`import`/`export`), então o site precisa ser servido por HTTP: abrir o HTML direto do disco não funciona. O `npm run dev` já resolve isso.

O site abre em http://localhost:8080 e recarrega sozinho quando você salva um arquivo HTML, CSS ou JS (no lugar do Go Live).

| Comando                | O que faz                                          |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento com recarga automática |
| `npm run format`       | Formata o código com o Prettier                    |
| `npm run format:check` | Só confere a formatação                            |

O site em si é estático e não depende do Vite: para publicar (GitHub Pages) basta enviar os arquivos como estão.
