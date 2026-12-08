
import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTarefas } from "./context/TodoContext";
import "./App.css";

function App() {
  const [filtro, setFiltro] = useState("todas");
  const { tarefas } = useTarefas();

  const concluidas = tarefas.filter(
    (tarefa) => tarefa.concluida
  ).length;

  const pendentes = tarefas.length - concluidas;

  return (
    <>
      <Header />

      <main className="container">
        <section className="resumo">
          <div className="resumo-card">
            <span>Total</span>
            <strong>{tarefas.length}</strong>
          </div>

          <div className="resumo-card">
            <span>Concluídas</span>
            <strong>{concluidas}</strong>
          </div>

          <div className="resumo-card">
            <span>Pendentes</span>
            <strong>{pendentes}</strong>
          </div>
        </section>

        <section className="todo-section">
          <h2>Minhas tarefas</h2>

          <TodoForm />

          <TodoList
            filtro={filtro}
            setFiltro={setFiltro}
          />
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 TodoFlow - Todos os direitos reservados.</p>
      </footer>
    </>
  );
}

export default App;
