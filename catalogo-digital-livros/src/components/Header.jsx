function Header(){
    return(
        <header className="header">
            <a className="marca" href="#catalogo" aria-label="Ir para o catálogo">
                <span className="marca-simbolo">BV</span>
                <span>
                    <strong>Biblioteca Viva</strong>
                    <small>catálogo digital de leituras</small>
                </span>
            </a>
            <nav className="nav" aria-label="Navegação Principal"></nav>
            </header>
    )
}

export default Header