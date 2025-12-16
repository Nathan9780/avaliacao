import React from 'react'
import CardCardapio from './CardCardapio'
import '/src/styles/PageCarda.css'

function PageCardapio() {
  return (
   <div>
    
    <div id='Cardapio'  >
      <div id='background-center'>
        <h2 className='section-title-center'>Nosso Cardápio da Semana</h2>
    <div className='card-list-container'>
    <CardCardapio />
    <CardCardapio/>
</div>
    </div>
    </div>

    <div id='background-center' className='card-list-container'>

    
    <CardCardapio />
   <CardCardapio />
    </div>
    </div>
  )
}

export default PageCardapio
