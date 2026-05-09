"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ProjectDialog } from "@/components/project-dialog"
import { TaskDialog } from "@/components/task-dialog"
import { TaskItem } from "@/components/task-item"
import type { Project, Task } from "@/types/task"
import { formatDateTime, getDeadlineStatus, getTimeRemaining } from "@/lib/date-utils"

interface ProjectCardProps {
  project: Project
  onUpdateProject: (id: string, updates: Partial<Project>) => void
  onDeleteProject: (id: string) => void
  onAddTask: (projectId: string, title: string, memo: string, deadline: string) => void
  onUpdateTask: (projectId: string, taskId: string, updates: Partial<Task>) => void
  onDeleteTask: (projectId: string, taskId: string) => void
  onToggleTaskComplete: (projectId: string, taskId: string) => void
}

export function ProjectCard({
  project,
  onUpdateProject,
  onDeleteProject,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleTaskComplete,
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  const urgentTaskCount = project.tasks.filter(
    (t) => !t.completed && ["overdue", "urgent", "warning"].includes(getDeadlineStatus(t.deadline))
  ).length

  const completedTaskCount = project.tasks.filter((t) => t.completed).length
  const totalTaskCount = project.tasks.length

  const projectStatus = getDeadlineStatus(project.deadline)
  const projectTimeRemaining = getTimeRemaining(project.deadline)

  const getProjectStatusBadge = () => {
    switch (projectStatus) {
      case "overdue":
        return <Badge variant="destructive">{projectTimeRemaining}</Badge>
      case "urgent":
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20">{projectTimeRemaining}</Badge>
      case "warning":
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20">{projectTimeRemaining}</Badge>
      default:
        return <Badge variant="secondary">{projectTimeRemaining}</Badge>
    }
  }

  const getCardBorderColor = () => {
    if (urgentTaskCount > 0) {
      return "border-l-red-500"
    }
    if (projectStatus === "overdue") {
      return "border-l-red-500"
    }
    if (projectStatus === "urgent" || projectStatus === "warning") {
      return "border-l-amber-500"
    }
    return "border-l-primary"
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className={`border-l-4 ${getCardBorderColor()} overflow-hidden`}>
        <CollapsibleTrigger asChild>
          <button className="w-full text-left p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-lg">{project.title}</h3>
                  {getProjectStatusBadge()}
                  {urgentTaskCount > 0 && (
                    <Badge className="bg-red-500/10 text-red-600 border-red-500/20">
                      {urgentTaskCount}件の緊急タスク
                    </Badge>
                  )}
                </div>
                {project.description && (
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>期限: {formatDateTime(project.deadline)}</span>
                  <span>
                    タスク: {completedTaskCount}/{totalTaskCount}件完了
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 text-muted-foreground transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="border-t px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-sm text-muted-foreground">タスク一覧</h4>
              <div className="flex items-center gap-2">
                <TaskDialog
                  onSubmit={(title, memo, deadline) =>
                    onAddTask(project.id, title, memo, deadline)
                  }
                  trigger={
                    <Button size="sm" variant="outline">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 mr-1"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                      タスク追加
                    </Button>
                  }
                />
                <ProjectDialog
                  mode="edit"
                  initialData={{
                    title: project.title,
                    description: project.description,
                    deadline: project.deadline,
                  }}
                  onSubmit={(title, description, deadline) =>
                    onUpdateProject(project.id, { title, description, deadline })
                  }
                  trigger={
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                        <path d="m15 5 4 4" />
                      </svg>
                      <span className="sr-only">案件を編集</span>
                    </Button>
                  }
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                  onClick={() => onDeleteProject(project.id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M3 6h18" />
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    <line x1="10" x2="10" y1="11" y2="17" />
                    <line x1="14" x2="14" y1="11" y2="17" />
                  </svg>
                  <span className="sr-only">案件を削除</span>
                </Button>
              </div>
            </div>
            {project.tasks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-12 w-12 mx-auto mb-2 opacity-50"
                >
                  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <path d="M12 11h4" />
                  <path d="M12 16h4" />
                  <path d="M8 11h.01" />
                  <path d="M8 16h.01" />
                </svg>
                <p>タスクがありません</p>
                <p className="text-sm">「タスク追加」ボタンでタスクを作成しましょう</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {project.tasks
                  .sort((a, b) => {
                    if (a.completed !== b.completed) return a.completed ? 1 : -1
                    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
                  })
                  .map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      projectId={project.id}
                      onUpdate={onUpdateTask}
                      onDelete={onDeleteTask}
                      onToggleComplete={onToggleTaskComplete}
                    />
                  ))}
              </div>
            )}
          </div>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
