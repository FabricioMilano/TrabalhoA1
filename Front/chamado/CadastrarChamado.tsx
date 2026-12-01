import { useState } from "react";
import { Chamado } from "../model/Chamado";
import axios from "axios";

function CadastrarChamado() {
    const [Descricao, setDescricao] = useState("");


    function submeterChamado(e: any) {
        e.preventDefault();
        enviarChamadoAPI();

    }

    async function enviarChamadoAPI() {
        const Chamado: Chamado = {
            Descricao,
        }

        try {
            const resposta = await axios.post("pages/chamado/cadastrar", Chamado);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Cadastrar chamado </h1>
                <div>
                    <label>Descricao</label>
                    <input type="text" onChange={(e) => setDescricao(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarChamado;