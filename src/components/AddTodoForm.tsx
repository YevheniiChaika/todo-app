import { type FormEvent, useState } from "react";

export const AddTodoForm = (props: { onAdd: (name: string) => void }) => {
  const [name, setName] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    props.onAdd(name);
    setName("");
  };
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input type="submit" value="Add" />
    </form>
  );
};
