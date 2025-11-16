export interface Todo {
  id: string;
  title: string;
  description?: string;
  createdAt: Date;
  completedAt?: Date;
  isCompleted: boolean;
}

export type TodoFormData = {
  title: string;
  description?: string;
};
