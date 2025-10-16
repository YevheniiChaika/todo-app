import type { OnTaskChange, Task } from "../types.tsx";
import { TaskItem } from "./TaskItem.tsx";

export const List = (props: {
  list: Task[];
  onChange: OnTaskChange;
  onDelete: (id: string) => void;
  filter?: boolean;
}) => {
  return (
    <div>
      {props.list.length ? (
        props.list
          .filter((task) =>
            props.filter !== undefined ? props.filter === task.completed : true,
          )
          .map((item) => (
            <TaskItem
              key={item.id}
              // onDoubleClick={() => {}}
              item={item}
              onChange={props.onChange}
              onClick={() => props.onDelete(item.id)}
            />
          ))
      ) : (
        <p>No tasks</p>
      )}
    </div>
  );
};
