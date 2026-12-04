import React from 'react';
import { Link } from 'react-router-dom';

function Menu() {
  return (
    <nav className="menu">
      <span className="menu-logo">TaskManager</span>
      <ul className="menu-links">
        <li>
          <Link to="/">Minhas Tarefas</Link>
        </li>
        <li>
          <Link to="/nova-tarefa">Nova Tarefa</Link>
        </li>
        <li>
          <Link to="/categorias">Categorias</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;    