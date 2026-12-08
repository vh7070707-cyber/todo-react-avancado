
import { useEffect, useState } from "react";

function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    const dadosSalvos = localStorage.getItem(chave);

    return dadosSalvos
      ? JSON.parse(dadosSalvos)
      : valorInicial;
  });

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor));
  }, [chave, valor]);

  return [valor, setValor];
}

export default useLocalStorage;
