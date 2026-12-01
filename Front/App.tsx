import React from 'react';
import CadastrarChamado from './chamado/CadastrarChamado';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/chamado/cadastro">Cadastrar Chamado</Link>
            </li>
            <li>
              <Link to="/livro/cadastrar">Cadastro de Chamado</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/chamado/cadastro" element={<CadastrarChamado />} />
          <Route path="/livro/cadastrar" element={<CadastrarLivro />} />
          <Route path="/livro/alterar/:id" element={<AlterarLivro />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
