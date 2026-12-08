
import { memo } from "react";
import { useTarefas } from "../context/TodoContext";

function TodoItem({ tarefa }) {
  const { alternarTarefa, removerTarefa } = useTarefas();

  return (
    <div className={`todo-item ${tarefa.concluida ? "concluida" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => alternarTarefa(tarefa.id)}
        />

        <span>{tarefa.titulo}</span>
      </label>

      <button
        className="btn-remover"
        onClick={() => removerTarefa(tarefa.id)}
      >
        Excluir
      </button>
    </div>
  );
}

export default memo(TodoItem);
