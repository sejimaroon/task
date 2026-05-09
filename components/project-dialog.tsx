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

interface ProjectDialogProps {
  onSubmit: (title: string, description: string, deadline: string) => void
  trigger: React.ReactNode
  initialData?: {
    title: string
    description: string
    deadline: string
  }
  mode?: "create" | "edit"
}

export function ProjectDialog({
  onSubmit,
  trigger,
  initialData,
  mode = "create",
}: ProjectDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState(initialData?.title ?? "")
  const [description, setDescription] = useState(initialData?.description ?? "")
  const [deadline, setDeadline] = useState(initialData?.deadline ? formatDeadlineInput(initialData.deadline) : getTodayString())

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit(title.trim(), description.trim(), deadline)
    setOpen(false)
    if (mode === "create") {
      setTitle("")
      setDescription("")
      setDeadline(getTodayString())
    }
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen && initialData) {
      setTitle(initialData.title)
      setDescription(initialData.description)
      setDeadline(formatDeadlineInput(initialData.deadline))
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "新規案件を作成" : "案件を編集"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="project-title" className="text-sm font-medium">
              案件名
            </label>
            <Input
              id="project-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="案件名を入力"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="project-description" className="text-sm font-medium">
              説明
            </label>
            <Textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="案件の説明を入力"
              rows={3}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="project-deadline" className="text-sm font-medium">
              期限
            </label>
            <Input
              id="project-deadline"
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
