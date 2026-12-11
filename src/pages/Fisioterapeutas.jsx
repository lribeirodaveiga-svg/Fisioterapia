import TituloSecao from '../components/TituloSecao'
import ItemLista from '../components/ItemLista'

function Fisioterapeutas() {
    const fisioterapeutas = [
        { id: 1, nome: 'Dr. Rafael Barbosa', especialidade: 'Ortopedia e Traumatologia', crefito: 'CREFITO-2 112233-F' },
        { id: 2, nome: 'Dra. Larissa Monteiro', especialidade: 'Fisioterapia Esportiva', crefito: 'CREFITO-2 445566-F' },
        { id: 3, nome: 'Dr. Gustavo Pereira', especialidade: 'Fisioterapia Neurológica', crefito: 'CREFITO-2 778899-F' }
    ]

    return (
        <div>
            <TituloSecao
                titulo="Fisioterapeutas"
                subtitulo="Profissionais cadastrados na clínica"
            />

            <form className="form-cadastro">
                <input type="text" placeholder="Nome do fisioterapeuta" />
                <input type="text" placeholder="Especialidade" />
                <input type="text" placeholder="Número do CREFITO" />
                <button
                    type="button"
                    className="botao-confirmar"
                    onClick={() => alert('Fisioterapeuta cadastrado com sucesso!')}
                >
                    Adicionar Fisioterapeuta
                </button>
            </form>

            <table className="tabela-dados">
                <thead>
                    <tr>
                        <th>Profissional</th>
                        <th>Especialidade</th>
                        <th>Registro</th>
                    </tr>
                </thead>
                <tbody>
                    {fisioterapeutas.map((fisio) => (
                        <ItemLista
                            key={fisio.id}
                            coluna1={fisio.nome}
                            coluna2={fisio.especialidade}
                            coluna3={fisio.crefito}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Fisioterapeutas