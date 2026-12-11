
import { useMemo } from "react";
import { useTarefas } from "../context/TodoContext";
import TodoItem from "./TodoItem";
import TodoFilters from "./TodoFilters";

function TodoList({ filtro, setFiltro }) {
  const { tarefas } = useTarefas();

  const tarefasFiltradas = useMemo(() => {
    if (filtro === "pendentes") {
      return tarefas.filter(
        (tarefa) => !tarefa.concluida
      );
    }

    if (filtro === "concluidas") {
      return tarefas.filter(
        (tarefa) => tarefa.concluida
      );
    }

    return tarefas;
  }, [tarefas, filtro]);

  return (
    <section className="todo-list">

      <TodoFilters
        filtro={filtro}
        setFiltro={setFiltro}
      />

      {tarefasFiltradas.length === 0 ? (
        <p className="mensagem-vazia">
          Nenhuma tarefa encontrada.
        </p>
      ) : (
        tarefasFiltradas.map((tarefa) => (
          <TodoItem
            key={tarefa.id}
            tarefa={tarefa}
          />
        ))
      )}

    </section>
  );
}

export default TodoList;
