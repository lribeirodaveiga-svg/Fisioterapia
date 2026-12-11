import CabecalhoClinica from './CabecalhoClinica'
import MenuNavegacao from './MenuNavegacao'

function EstruturaInterna({ children, trocarPagina, paginaAtiva }) {
    return (
        <div>
            <CabecalhoClinica />
            <div className="area-principal">
                <MenuNavegacao trocarPagina={trocarPagina} paginaAtiva={paginaAtiva} />
                <main className="conteudo-pagina">{children}</main>
            </div>
        </div>
    )
}

export default EstruturaInterna