import TituloSecao from '../components/TituloSecao'
import ItemLista from '../components/ItemLista'

function Dashboard() {
    return (
        <div>
            <TituloSecao
                titulo="Painel Geral"
                subtitulo="Resumo dos atendimentos de fisioterapia"
            />

            <div className="caixas-numeros">
                <div className="caixa-numero">
                    <span>Sessões Hoje</span>
                    <h3>18</h3>
                </div>
                <div className="caixa-numero">
                    <span>Pacientes Ativos</span>
                    <h3>64</h3>
                </div>
                <div className="caixa-numero">
                    <span>Fisioterapeutas</span>
                    <h3>5</h3>
                </div>
            </div>

            <h3>Próximas Sessões do Dia</h3>
            <table className="tabela-dados">
                <thead>
                    <tr>
                        <th>Horário</th>
                        <th>Paciente</th>
                        <th>Tratamento</th>
                    </tr>
                </thead>
                <tbody>
                    <ItemLista coluna1="08:00" coluna2="Marcos Oliveira" coluna3="Fisioterapia Ortopédica" />
                    <ItemLista coluna1="09:30" coluna2="Juliana Martins" coluna3="Reabilitação Pós-Operatória" />
                    <ItemLista coluna1="11:00" coluna2="Fernando Souza" coluna3="Pilates Clínico" />
                </tbody>
            </table>
        </div>
    )
}

export default Dashboard