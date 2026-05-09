export interface Task {
  id: string
  title: string
  memo: string
  deadline: string
  completed: boolean
  createdAt: string
}

export interface Project {
  id: string
  title: string
  description: string
  deadline: string
  tasks: Task[]
  createdAt: string
}
