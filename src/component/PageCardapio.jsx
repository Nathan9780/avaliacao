import React from 'react'
import CardCardapio from './CardCardapio'

function PageCardapio() {
  return (
   <div>
    <div id='Cardapio' className='background-center'>
        <h2 className='section-title-center'>Nosso Cardápio da Semana</h2>
    <CardCardapio />
    <CardCardapio/>

    </div>

    <div className='background-center'>
    
    <CardCardapio />
    <CardCardapio />
    </div>
    </div>
  )
}

export default PageCardapio
