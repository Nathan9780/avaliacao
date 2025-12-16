import React from 'react'
import '../styles/Card.css'
function CardCardapio() {
  return (
    <div className="card-product">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUFQH-VXTTXiFSsLxHYZXafkxRdKry4IU7Mg&s" alt="" className="card-image"/>
      <h3 className="card-title">Produtos Selecionados</h3>
      <p className='about-paragraph'>Prato completo com carne e arroz</p>
      <span className="card-price">R$ 19.99</span>
      <button className="card-button">Comprar</button>
    </div>
  )
}

export default CardCardapio
