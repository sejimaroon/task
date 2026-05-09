"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TaskDialog } from "@/components/task-dialog"
import type { Task } from "@/types/task"
import { formatDateTime, getDeadlineStatus, getTimeRemaining } from "@/lib/date-utils"

interface TaskItemProps {
  task: Task
  projectId: string
  onUpdate: (projectId: string, taskId: string, updates: Partial<Task>) => void
  onDelete: (projectId: string, taskId: string) => void
  onToggleComplete: (projectId: string, taskId: string) => void
}

export function TaskItem({
  task,
  projectId,
  onUpdate,
  onDelete,
  onToggleComplete,
}: TaskItemProps) {
  const status = getDeadlineStatus(task.deadline)
  const timeRemaining = getTimeRemaining(task.deadline)

  const getStatusBadge = () => {
    if (task.completed) {
      return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">完了</Badge>
    }
    switch (status) {
      case "overdue":
        return <Badge variant="destructive">{timeRemaining}</Badge>
      case "urgent":
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20">{timeRemaining}</Badge>
      case "warning":
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20">{timeRemaining}</Badge>
      default:
        return <Badge variant="secondary">{timeRemaining}</Badge>
    }
  }

  const getCardStyles = () => {
    if (task.completed) {
      return "border-emerald-500/30 bg-emerald-50/50"
    }
    switch (status) {
      case "overdue":
        return "border-red-500/50 bg-red-50/50"
      case "urgent":
        return "border-red-400/40 bg-red-50/30"
      case "warning":
        return "border-amber-400/40 bg-amber-50/30"
      default:
        return "border-border bg-card"
    }
  }

  return (
    <Card className={`p-4 transition-all ${getCardStyles()}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleComplete(projectId, task.id)}
          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            task.completed
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-muted-foreground/40 hover:border-primary"
          }`}
          aria-label={task.completed ? "タスクを未完了にする" : "タスクを完了にする"}
        >
          {task.completed && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4
                className={`font-medium ${
                  task.completed ? "text-muted-foreground line-through" : "text-foreground"
                }`}
              >
                {task.title}
              </h4>
              {task.memo && (
                <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">
                  {task.memo}
                </p>
              )}
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <span>期限: {formatDateTime(task.deadline)}</span>
                {getStatusBadge()}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <TaskDialog
                mode="edit"
                initialData={{
                  title: task.title,
                  memo: task.memo,
                  deadline: task.deadline,
                }}
                onSubmit={(title, memo, deadline) =>
                  onUpdate(projectId, task.id, { title, memo, deadline })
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
                    <span className="sr-only">編集</span>
                  </Button>
                }
              />
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                onClick={() => onDelete(projectId, task.id)}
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
                <span className="sr-only">削除</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
