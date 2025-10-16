import type { Dispatch, SetStateAction } from "react";

export const FilterControl = (props: {
  filter?: boolean;
  setFilter: Dispatch<SetStateAction<boolean | undefined>>;
}) => {
  return (
    <form>
      <span>Filter: </span>
      <span>
        <input
          type="radio"
          id="all"
          value={0}
          name={"completionFilter"}
          checked={props.filter === undefined}
          onChange={() => props.setFilter(undefined)}
        />
        <label htmlFor="all">All</label>
      </span>
      <span>
        <input
          type="radio"
          id="completed"
          value={1}
          name={"completionFilter"}
          checked={props.filter === true}
          onChange={() => props.setFilter(true)}
        />
        <label htmlFor="completed">Completed</label>
      </span>
      <span>
        <input
          type="radio"
          id="notCompleted"
          value={2}
          name={"completionFilter"}
          checked={props.filter === false}
          onChange={() => props.setFilter(false)}
        />
        <label htmlFor="notCompleted">Not completed</label>
      </span>
    </form>
  );
};
