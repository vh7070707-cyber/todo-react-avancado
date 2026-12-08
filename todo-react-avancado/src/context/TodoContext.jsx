
import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [tarefas, setTarefas] = useLocalStorage(
    "tarefas",
    []
  );

  function adicionarTarefa(titulo) {
    const novaTarefa = {
      id: Date.now(),
      titulo: titulo,
      concluida: false,
    };

    setTarefas((tarefasAtuais) => [
      ...tarefasAtuais,
      novaTarefa,
    ]);
  }

  function alternarTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  function removerTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter((tarefa) => tarefa.id !== id)
    );
  }

  return (
    <TodoContext.Provider
      value={{
        tarefas,
        adicionarTarefa,
        alternarTarefa,
        removerTarefa,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTarefas() {
  const contexto = useContext(TodoContext);

  if (!contexto) {
    throw new Error(
      "useTarefas deve ser utilizado dentro de TodoProvider"
    );
  }

  return contexto;
}
