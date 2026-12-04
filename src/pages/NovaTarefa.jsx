import React, { useState } from 'react';

function NovaTarefa() {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [cadastrada, setCadastrada] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCadastrada(true);
    setNome('');
    setDescricao('');
    setDataEntrega('');
  };

  return (
    <div>
      <h1>Nova Tarefa</h1>
      <form className="form-tarefa" onSubmit={handleSubmit}>
        <div className="campo">
          <label htmlFor="nome">Nome da tarefa:</label>
          <input
            id="nome"
            type="text"
            placeholder="Ex: Estudar React Router DOM"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="descricao">Descrição:</label>
          <textarea
            id="descricao"
            rows="4"
            placeholder="Descreva os detalhes da atividade..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="dataEntrega">Data de entrega:</label>
          <input
            id="dataEntrega"
            type="date"
            value={dataEntrega}
            onChange={(e) => setDataEntrega(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-adicionar">
          Adicionar Tarefa
        </button>
      </form>

      {cadastrada && (
        <div className="mensagem-sucesso">
          Tarefa cadastrada com sucesso!
        </div>
      )}
    </div>
  );
}

export default NovaTarefa;