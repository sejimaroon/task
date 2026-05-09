"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { getTodayString, formatDeadlineInput } from "@/lib/date-utils"

interface TaskDialogProps {
  onSubmit: (title: string, memo: string, deadline: string) => void
  trigger: React.ReactNode
  initialData?: {
    title: string
    memo: string
    deadline: string
  }
  mode?: "create" | "edit"
}

export function TaskDialog({
  onSubmit,
  trigger,
  initialData,
  mode = "create",
}: TaskDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState(initialData?.title ?? "")
  const [memo, setMemo] = useState(initialData?.memo ?? "")
  const [deadline, setDeadline] = useState(initialData?.deadline ? formatDeadlineInput(initialData.deadline) : getTodayString())

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit(title.trim(), memo.trim(), deadline)
    setOpen(false)
    if (mode === "create") {
      setTitle("")
      setMemo("")
      setDeadline(getTodayString())
    }
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen && initialData) {
      setTitle(initialData.title)
      setMemo(initialData.memo)
      setDeadline(formatDeadlineInput(initialData.deadline))
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "新規タスクを作成" : "タスクを編集"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="task-title" className="text-sm font-medium">
              タスク名
            </label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="タスク名を入力"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="task-memo" className="text-sm font-medium">
              メモ
            </label>
            <Textarea
              id="task-memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="タスクのメモを入力"
              rows={4}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="task-deadline" className="text-sm font-medium">
              期限
            </label>
            <Input
              id="task-deadline"
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button type="submit">
              {mode === "create" ? "作成" : "保存"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
