
import { useState } from "react";
import { useTarefas } from "../context/TodoContext";

function TodoForm() {
  const [titulo, setTitulo] = useState("");
  const { adicionarTarefa } = useTarefas();

  function handleSubmit(event) {
    event.preventDefault();

    if (!titulo.trim()) return;

    adicionarTarefa(titulo.trim());
    setTitulo("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="O que você precisa fazer?"
        value={titulo}
        onChange={(event) => setTitulo(event.target.value)}
      />

      <button type="submit">
        + Adicionar tarefa
      </button>
    </form>
  );
}

export default TodoForm;
