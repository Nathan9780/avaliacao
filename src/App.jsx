import { useState } from 'react'
import '/src/styles/global.css'
import Header from './component/Header'
import PageInicio from './component/PageInicio'
import PageVantagens from './component/PageVantagens'
import PageCardapio from './component/PageCardapio'
import PageSobre from './component/PageSobre'
import Pagelocal from './component/Pagelocal'
import PageContact from './component/PageContact'
import Footer from './component/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
  <div>
    <header>
    <Header />
   </header>
     

    <main>
    <PageInicio />  
    <PageVantagens />
    <PageCardapio />
    <PageSobre />
    <Pagelocal />
    <PageContact />
    </main>

    <footer>
    <Footer />
    </footer>
     </div>

  )
}

export default App
