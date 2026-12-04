import React from 'react';
import { Link } from 'react-router-dom';

function Tarefas() {
  const tarefas = [
    { id: 1, nome: 'Configurar ambiente React com Vite', status: 'Concluída' },
    { id: 2, nome: 'Criar componentes de navegação com Link', status: 'Concluída' },
    { id: 3, nome: 'Implementar formulário de nova tarefa', status: 'Pendente' },
    { id: 4, nome: 'Revisar rotas dinâmicas com useParams', status: 'Pendente' },
    { id: 5, nome: 'Publicar atividade no repositório', status: 'Pendente' },
  ];

  return (
    <div>
      <h1>Minhas Tarefas</h1>
      <div className="lista-tarefas">
        {tarefas.map((tarefa) => (
          <div key={tarefa.id} className="card-tarefa">
            <div className="tarefa-info">
              <Link to={`/tarefas/${tarefa.id}`} className="tarefa-link">
                {tarefa.nome}
              </Link>
              <small>Clique no título para abrir detalhes (/tarefas/{tarefa.id})</small>
            </div>
            <span
              className={`status ${
                tarefa.status === 'Concluída' ? 'concluida' : 'pendente'
              }`}
            >
              {tarefa.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tarefas;