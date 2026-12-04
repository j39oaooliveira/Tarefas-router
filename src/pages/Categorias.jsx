import React from 'react';

function Categorias() {
  const categorias = [
    {
      titulo: 'Estudos',
      descricao: 'Atividades acadêmicas, exercícios de programação, leituras e preparação para avaliações.',
    },
    {
      titulo: 'Trabalho',
      descricao: 'Demandas profissionais, reuniões de equipe, entregas de projetos e prazos corporativos.',
    },
    {
      titulo: 'Pessoal',
      descricao: 'Compromissos do dia a dia, organização doméstica, saúde e metas individuais.',
    },
  ];

  return (
    <div>
      <h1>Categorias</h1>
      <div className="grid-categorias">
        {categorias.map((cat, index) => (
          <div key={index} className="card-categoria">
            <h2>{cat.titulo}</h2>
            <p>{cat.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categorias;