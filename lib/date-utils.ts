export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function getDaysUntilDeadline(deadline: string): number {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const deadlineDate = new Date(deadline)
  deadlineDate.setHours(0, 0, 0, 0)
  const diffTime = deadlineDate.getTime() - now.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function getHoursUntilDeadline(deadline: string): number {
  const now = new Date()
  const deadlineDate = new Date(deadline)
  const diffTime = deadlineDate.getTime() - now.getTime()
  return Math.floor(diffTime / (1000 * 60 * 60))
}

export function getDeadlineStatus(deadline: string): "overdue" | "urgent" | "warning" | "normal" {
  const hours = getHoursUntilDeadline(deadline)
  if (hours < 0) return "overdue"
  if (hours <= 24) return "urgent"
  if (hours <= 72) return "warning"
  return "normal"
}

export function getTodayString(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  const hours = String(today.getHours()).padStart(2, "0")
  const minutes = String(today.getMinutes()).padStart(2, "0")
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export function formatDeadlineInput(dateString: string): string {
  // datetime-local用にフォーマット
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return getTodayString()
  }
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const hours = String(date.getHours()).padStart(2, "0")
  const minutes = String(date.getMinutes()).padStart(2, "0")
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export function getTimeRemaining(deadline: string): string {
  const hours = getHoursUntilDeadline(deadline)
  if (hours < 0) {
    const absHours = Math.abs(hours)
    if (absHours < 24) {
      return `${absHours}時間超過`
    }
    return `${Math.floor(absHours / 24)}日超過`
  }
  if (hours < 1) {
    const minutes = Math.floor((new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60))
    return `あと${Math.max(0, minutes)}分`
  }
  if (hours < 24) {
    return `あと${hours}時間`
  }
  return `あと${Math.floor(hours / 24)}日`
}
