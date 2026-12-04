import React from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesTarefa() {
  const { id } = useParams();

  return (
    <div>
      <h1>Detalhes da Tarefa</h1>
      <div className="card-detalhes">
        <p>
          <strong>ID da Tarefa selecionada:</strong> {id}
        </p>
        <p>
          Esta página foi carregada dinamicamente através da rota{' '}
          <code>/tarefas/{id}</code> utilizando o hook <code>useParams()</code>.
        </p>
        <Link to="/" className="btn-voltar">
          ← Voltar para Minhas Tarefas
        </Link>
      </div>
    </div>
  );
}

export default DetalhesTarefa;