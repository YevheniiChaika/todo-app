import type { OnTaskChange, Task } from "../types.tsx";
import { useState } from "react";

export function TaskItem(props: {
  // onDoubleClick: () => void;
  item: Task;
  onChange: OnTaskChange;
  onClick: () => void;
}) {
  const [isEditing, setEditing] = useState(false);
  const [name, setName] = useState(props.item.name);
  return (
    <div>
      {isEditing ? (
        <input
          type="text"
          defaultValue={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          onBlur={() => {
            props.onChange(props.item.id, { name });
            setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              props.onChange(props.item.id, { name });
              setEditing(false);
            }
          }}
        />
      ) : (
        <span
          onDoubleClick={() => {
            setEditing(true);
          }}
        >
          {props.item.name}
        </span>
      )}
      <input
        type="checkbox"
        defaultChecked={props.item.completed}
        onChange={() =>
          props.onChange(props.item.id, { completed: !props.item.completed })
        }
      />
      <button onClick={props.onClick}>Delete</button>
    </div>
  );
}
