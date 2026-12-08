
import { useTarefas } from "../context/TodoContext";
import TodoItem from "./TodoItem";

function TodoList() {
  const { tarefas } = useTarefas();

  return (
    <div className="todo-list">
      {tarefas.length === 0 ? (
        <p className="mensagem-vazia">
          Nenhuma tarefa cadastrada ainda.
        </p>
      ) : (
        tarefas.map((tarefa) => (
          <TodoItem key={tarefa.id} tarefa={tarefa} />
        ))
      )}
    </div>
  );
}

export default TodoList;
