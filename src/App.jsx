import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Main } from './components/layout/Main'
import Nome from './components/nome'
import { Profissao } from './components/Profissao'
import { Futuro } from './components/futuro'
import { Cursos} from './components/cursos'
import { Foto } from './components/foto'
import BotaoAcao from './components/botãoAcao'
import './App.css'

function App() {

  return (
    <div>
      <Header />
      <Main>
        <Foto />
        <Nome />
        <Profissao />
        <Cursos />
        <Futuro />
        <BotaoAcao />
      </Main>
      <Footer />
        
      
    </div>
  )
}

export default App
