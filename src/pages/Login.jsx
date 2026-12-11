import { useState } from 'react'
import TituloSecao from '../components/TituloSecao'

function Login({ entrarNoSistema }) {
    const [usuario, setUsuario] = useState('')
    const [senha, setSenha] = useState('')

    function validarAcesso(evento) {
        evento.preventDefault()

        if (usuario === 'leo@hotmail.com' && senha === '12345') {
            entrarNoSistema()
        } else {
            alert('Usuário ou senha inválidos!')
        }
    }

    return (
        <div className="tela-login">
            <form className="form-login" onSubmit={validarAcesso}>
                <TituloSecao
                    titulo="FisioMovimento"
                    subtitulo="Faça login para acessar a clínica"
                />

                <label>E-mail:</label>
                <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                />

                <label>Senha:</label>
                <input
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />

                <button type="submit" className="botao-confirmar">
                    Entrar
                </button>
            </form>
        </div>
    )
}

export default Login