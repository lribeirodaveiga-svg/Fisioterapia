function MenuNavegacao({ trocarPagina, paginaAtiva }) {
    return (
        <aside className="menu-navegacao">
            <h2>Menu</h2>
            <ul>
                <li>
                    <button
                        className={paginaAtiva === 'dashboard' ? 'ativo' : ''}
                        onClick={() => trocarPagina('dashboard')}
                    >
                        Dashboard
                    </button>
                </li>
                <li>
                    <button
                        className={paginaAtiva === 'pacientes' ? 'ativo' : ''}
                        onClick={() => trocarPagina('pacientes')}
                    >
                        Pacientes
                    </button>
                </li>
                <li>
                    <button
                        className={paginaAtiva === 'fisioterapeutas' ? 'ativo' : ''}
                        onClick={() => trocarPagina('fisioterapeutas')}
                    >
                        Fisioterapeutas
                    </button>
                </li>
            </ul>

            <button className="botao-desconectar" onClick={() => trocarPagina('login')}>
                Sair do Sistema
            </button>
        </aside>
    )
}

export default MenuNavegacao