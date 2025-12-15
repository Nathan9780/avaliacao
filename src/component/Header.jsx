import React from 'react'
import '/src/styles/Header.css/'
function Header() {
  return (
    <header  className="header-style">
        <div className="header-logo-container">

        <span className="title1"> 🥗 Restaurante Popular Saudável</span>
        </div>


        <nav className="nav-menu">
            <a href="#Inicio" className="nav-link">Inicio</a>
            <a href="#Vantagens" className="nav-link">Vantagens</a>
            <a href="#Cardapio" className="nav-link">Cardápio</a>
            <a href="#Sobre" className="nav-link">Sobre Nós</a>
            <a href="#Localizacao" className="nav-link">Localização</a>
            <a href="#Contato" className="nav-link">Contato</a>
        </nav>
      </header>
  )
}

export default Header
