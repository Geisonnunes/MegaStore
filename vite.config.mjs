import { defineConfig } from 'vite'

/*
 * Servidor de desenvolvimento (npm run dev).
 * Este plugin recarrega a página inteira sempre que um HTML, CSS ou JS do
 * projeto muda, como o Go Live fazia (as páginas são HTML puro, sem HMR).
 */
const recarregarAoSalvar = () => ({
   name: 'recarregar-ao-salvar',
   handleHotUpdate({ file, server }) {
      if (/\.(html|css|js)$/.test(file) && !file.includes('node_modules')) {
         server.ws.send({ type: 'full-reload' })
         return []
      }
   },
})

export default defineConfig({
   plugins: [recarregarAoSalvar()],
   server: {
      port: 8080,
      open: true,
   },
})
