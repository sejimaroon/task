"use client"

import { useState, useEffect, useCallback } from "react"
import type { Project, Task } from "@/types/task"

const STORAGE_KEY = "task-manager-projects"

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setProjects(JSON.parse(stored))
      } catch {
        setProjects([])
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
    }
  }, [projects, isLoaded])

  const addProject = useCallback((title: string, description: string, deadline: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title,
      description,
      deadline,
      tasks: [],
      createdAt: new Date().toISOString(),
    }
    setProjects((prev) => [...prev, newProject])
    return newProject
  }, [])

  const updateProject = useCallback((id: string, updates: Partial<Omit<Project, "id" | "tasks" | "createdAt">>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const addTask = useCallback((projectId: string, title: string, memo: string, deadline: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      memo,
      deadline,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, tasks: [...p.tasks, newTask] } : p
      )
    )
    return newTask
  }, [])

  const updateTask = useCallback((projectId: string, taskId: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, ...updates } : t
              ),
            }
          : p
      )
    )
  }, [])

  const deleteTask = useCallback((projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, tasks: p.tasks.filter((t) => t.id !== taskId) }
          : p
      )
    )
  }, [])

  const toggleTaskComplete = useCallback((projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
              ),
            }
          : p
      )
    )
  }, [])

  return {
    projects,
    isLoaded,
    addProject,
    updateProject,
    deleteProject,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
  }
}
