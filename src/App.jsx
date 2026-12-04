import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Tarefas from './pages/Tarefas';
import NovaTarefa from './pages/NovaTarefa';
import Categorias from './pages/Categorias';
import DetalhesTarefa from './pages/DetalhesTarefa';
import './App.css';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Menu />
      <main className="container">
        <Routes>
          <Route path="/" element={<Tarefas />} />
          <Route path="/nova-tarefa" element={<NovaTarefa />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/tarefas/:id" element={<DetalhesTarefa />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
