export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: number;
  name: string;
  subject: string;
  priority: Priority;
  done: boolean;
}

export type FilterType = 'all' | 'done' | 'notdone';
