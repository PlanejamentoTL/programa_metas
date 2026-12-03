import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Chart } from 'chart.js'
import './index.css'
import App from './App.jsx'

// Fonte dos gráficos (Chart.js desenha em canvas e não herda o CSS).
Chart.defaults.font.family = '"Montserrat", system-ui, Avenir, Helvetica, Arial, sans-serif'
// Redesenha os gráficos já criados quando a Montserrat terminar de carregar.
document.fonts?.ready.then(() => {
  Object.values(Chart.instances).forEach((grafico) => grafico.update())
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


