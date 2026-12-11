import { useState } from 'react'
import './App.css'

import EstruturaInterna from './components/EstruturaInterna'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Fisioterapeutas from './pages/Fisioterapeutas'

function App() {
  const [pagina, setPagina] = useState('login')

  if (pagina === 'login') {
    return <Login entrarNoSistema={() => setPagina('dashboard')} />
  }

  return (
    <EstruturaInterna trocarPagina={setPagina} paginaAtiva={pagina}>
      {pagina === 'dashboard' && <Dashboard />}
      {pagina === 'pacientes' && <Pacientes />}
      {pagina === 'fisioterapeutas' && <Fisioterapeutas />}
    </EstruturaInterna>
  )
}

export default App