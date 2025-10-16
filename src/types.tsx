export interface Task {
  name: string;
  completed: boolean;
  id: string;
}
export type OnTaskChange = (
  id: string,
  payload: { name?: string; completed?: boolean },
) => void;
