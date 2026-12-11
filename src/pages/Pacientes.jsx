import TituloSecao from '../components/TituloSecao'
import ItemLista from '../components/ItemLista'

function Pacientes() {
    const pacientes = [
        { id: 1, nome: 'Marcos Oliveira', tratamento: 'Lombalgia', telefone: '(24) 99812-3456' },
        { id: 2, nome: 'Juliana Martins', tratamento: 'Joelho Direito', telefone: '(24) 99745-1122' },
        { id: 3, nome: 'Fernando Souza', tratamento: 'Coluna Cervical', telefone: '(24) 99933-8877' },
        { id: 4, nome: 'Patrícia Alves', tratamento: 'Tendinite no Ombro', telefone: '(24) 98821-4455' }
    ]

    return (
        <div>
            <TituloSecao
                titulo="Pacientes"
                subtitulo="Lista de pacientes em tratamento"
            />

            <form className="form-cadastro">
                <input type="text" placeholder="Nome completo do paciente" />
                <input type="text" placeholder="Tipo de tratamento" />
                <input type="text" placeholder="Telefone" />
                <button
                    type="button"
                    className="botao-confirmar"
                    onClick={() => alert('Paciente cadastrado com sucesso!')}
                >
                    Adicionar Paciente
                </button>
            </form>

            <table className="tabela-dados">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Tratamento</th>
                        <th>Telefone</th>
                    </tr>
                </thead>
                <tbody>
                    {pacientes.map((paciente) => (
                        <ItemLista
                            key={paciente.id}
                            coluna1={paciente.nome}
                            coluna2={paciente.tratamento}
                            coluna3={paciente.telefone}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Pacientes