import axios from "axios";
import { useEffect, useState } from "react";
import { Chamado } from "../model/Chamado";


function ListarNaoResolvido() {

    const [Chamado, setChamado] = useState<Chamado[]>([]);

    useEffect(() => {
        ListarChamadoAPI();
    }, [])

    async function ListarChamadoAPI() {
        try {
            const resposta = await axios.get<Chamado[]>("http://localhost:5000/api/naoresolvidos/");
            setChamado(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Chamado </h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>id</th>
                        <th>Descricao</th>
                        <th>data</th>
                        <th>status</th>
                       
                    </tr>
                </thead>
                <tbody>
                    {Chamado.map((Chamado) => (
                        <tr key={Chamado.id}>
                            <td>{Chamado.id}</td>
                            <td>{Chamado.Descricao}</td>
                            <td>{Chamado.data}</td>
                            <td>{Chamado.status}</td>
                
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    );
}

export default ListarNaoResolvido;