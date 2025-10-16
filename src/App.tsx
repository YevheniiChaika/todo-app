import { useEffect, useState } from "react";
import "./App.css";
import { List } from "./components/List.tsx";
import type { Task } from "./types.tsx";
import { FilterControl } from "./components/FilterControl.tsx";
import { AddTodoForm } from "./components/AddTodoForm.tsx";

const getStoredData = (): Task[] => {
  const storedList = localStorage.getItem("list");
  if (!storedList) {
    return [];
  }
  return JSON.parse(storedList);
};

function App() {
  const [list, setList] = useState(getStoredData);
  const [filter, setFilter] = useState<boolean>();
  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
  }, [list]);
  const onDelete = (id: string) => {
    setList((prevList) => prevList.filter((item) => item.id !== id));
  };
  const onChange = (
    id: string,
    payload: { name?: string; completed?: boolean },
  ) => {
    setList((prevList) =>
      prevList.map((item) => (item.id === id ? { ...item, ...payload } : item)),
    );
  };
  const onAdd = (name: string) => {
    setList((prevList) => [
      ...prevList,
      { id: `${Date.now()}-${Math.random()}`, name, completed: false },
    ]);
  };
  return (
    <>
      <h1>Todo app</h1>
      <AddTodoForm onAdd={onAdd} />
      <FilterControl filter={filter} setFilter={setFilter} />
      <List
        list={list}
        onDelete={onDelete}
        onChange={onChange}
        filter={filter}
      />
    </>
  );
}

export default App;
