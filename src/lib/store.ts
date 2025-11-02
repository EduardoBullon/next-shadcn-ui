"use client"

// Tipos de datos
export interface Project {
  id: string
  name: string
  description: string
  category: string
  priority: string
  status: string
  progress: number
  teamMembers: string[] // IDs de miembros del equipo
  createdAt: Date
}

export interface TeamMember {
  userId: string
  role: string
  name: string
  email: string
  position: string
  birthdate: string
  phone: string
  projectId: string
  isActive: boolean
}

export interface Task {
  id: string
  description: string
  projectId: string
  status: string
  priority: string
  userId: string
  dateline: string
}

export interface Config {
  theme: string
  notifications: boolean
  emailAlerts: boolean
  language: string
  timezone: string
}

// Estado inicial
let projects: Project[] = [
  {
    id: "1",
    name: "E-commerce Platform",
    description: "Plataforma de comercio electrónico con Next.js",
    category: "web",
    priority: "high",
    status: "En progreso",
    progress: 65,
    teamMembers: ["1", "2"],
    createdAt: new Date("2025-10-01"),
  },
  {
    id: "2",
    name: "Mobile App",
    description: "Aplicación móvil con React Native",
    category: "mobile",
    priority: "medium",
    status: "En revisión",
    progress: 90,
    teamMembers: ["3"],
    createdAt: new Date("2025-09-15"),
  },
  {
    id: "3",
    name: "Dashboard Analytics",
    description: "Panel de análisis con visualizaciones",
    category: "web",
    priority: "low",
    status: "Planificado",
    progress: 20,
    teamMembers: ["4"],
    createdAt: new Date("2025-10-20"),
  },
]

let teamMembers: TeamMember[] = [
  {
    userId: "1",
    role: "Frontend Developer",
    name: "María García",
    email: "maria@example.com",
    position: "Senior Developer",
    birthdate: "1990-05-15",
    phone: "+34 612 345 678",
    projectId: "1",
    isActive: true,
  },
  {
    userId: "2",
    role: "Backend Developer",
    name: "Juan Pérez",
    email: "juan@example.com",
    position: "Lead Developer",
    birthdate: "1988-08-22",
    phone: "+34 623 456 789",
    projectId: "1",
    isActive: true,
  },
  {
    userId: "3",
    role: "UI/UX Designer",
    name: "Ana López",
    email: "ana@example.com",
    position: "Designer",
    birthdate: "1992-03-10",
    phone: "+34 634 567 890",
    projectId: "2",
    isActive: false,
  },
  {
    userId: "4",
    role: "DevOps Engineer",
    name: "Carlos Ruiz",
    email: "carlos@example.com",
    position: "DevOps Lead",
    birthdate: "1985-11-30",
    phone: "+34 645 678 901",
    projectId: "3",
    isActive: true,
  },
  {
    userId: "5",
    role: "Project Manager",
    name: "Laura Martínez",
    email: "laura@example.com",
    position: "PM",
    birthdate: "1987-07-18",
    phone: "+34 656 789 012",
    projectId: "1",
    isActive: true,
  },
]

let tasks: Task[] = [
  {
    id: "1",
    description: "Implementar autenticación",
    projectId: "1",
    status: "En progreso",
    priority: "Alta",
    userId: "1",
    dateline: "2025-11-15",
  },
  {
    id: "2",
    description: "Diseñar pantalla de perfil",
    projectId: "2",
    status: "Pendiente",
    priority: "Media",
    userId: "3",
    dateline: "2025-11-20",
  },
  {
    id: "3",
    description: "Configurar CI/CD",
    projectId: "3",
    status: "Completado",
    priority: "Alta",
    userId: "4",
    dateline: "2025-11-10",
  },
  {
    id: "4",
    description: "Optimizar queries SQL",
    projectId: "1",
    status: "En progreso",
    priority: "Urgente",
    userId: "2",
    dateline: "2025-11-12",
  },
  {
    id: "5",
    description: "Documentar API endpoints",
    projectId: "3",
    status: "Pendiente",
    priority: "Baja",
    userId: "5",
    dateline: "2025-11-25",
  },
]

let config: Config = {
  theme: "light",
  notifications: true,
  emailAlerts: true,
  language: "es",
  timezone: "Europe/Madrid",
}

// Listeners para notificar cambios
type Listener = () => void
const listeners: Listener[] = []

function notifyListeners() {
  listeners.forEach((listener) => listener())
}

export function subscribe(listener: Listener) {
  listeners.push(listener)
  return () => {
    const index = listeners.indexOf(listener)
    if (index > -1) {
      listeners.splice(index, 1)
    }
  }
}

// CRUD Projects
export function getProjects(): Project[] {
  return [...projects]
}

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export function createProject(project: Omit<Project, "id" | "createdAt">): Project {
  const newProject: Project = {
    ...project,
    id: Date.now().toString(),
    createdAt: new Date(),
  }
  projects = [...projects, newProject]
  notifyListeners()
  return newProject
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const index = projects.findIndex((p) => p.id === id)
  if (index === -1) return null
  projects[index] = { ...projects[index], ...updates }
  notifyListeners()
  return projects[index]
}

export function deleteProject(id: string): boolean {
  const initialLength = projects.length
  projects = projects.filter((p) => p.id !== id)
  if (projects.length < initialLength) {
    notifyListeners()
    return true
  }
  return false
}

// CRUD Team Members
export function getTeamMembers(): TeamMember[] {
  return [...teamMembers]
}

export function getTeamMember(userId: string): TeamMember | undefined {
  return teamMembers.find((m) => m.userId === userId)
}

export function createTeamMember(member: TeamMember): TeamMember {
  teamMembers = [...teamMembers, member]
  notifyListeners()
  return member
}

export function updateTeamMember(userId: string, updates: Partial<TeamMember>): TeamMember | null {
  const index = teamMembers.findIndex((m) => m.userId === userId)
  if (index === -1) return null
  teamMembers[index] = { ...teamMembers[index], ...updates }
  notifyListeners()
  return teamMembers[index]
}

export function deleteTeamMember(userId: string): boolean {
  const initialLength = teamMembers.length
  teamMembers = teamMembers.filter((m) => m.userId !== userId)
  if (teamMembers.length < initialLength) {
    notifyListeners()
    return true
  }
  return false
}

// CRUD Tasks
export function getTasks(): Task[] {
  return [...tasks]
}

export function getTask(id: string): Task | undefined {
  return tasks.find((t) => t.id === id)
}

export function createTask(task: Omit<Task, "id">): Task {
  const newTask: Task = {
    ...task,
    id: Date.now().toString(),
  }
  tasks = [...tasks, newTask]
  notifyListeners()
  return newTask
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) return null
  tasks[index] = { ...tasks[index], ...updates }
  notifyListeners()
  return tasks[index]
}

export function deleteTask(id: string): boolean {
  const initialLength = tasks.length
  tasks = tasks.filter((t) => t.id !== id)
  if (tasks.length < initialLength) {
    notifyListeners()
    return true
  }
  return false
}

// Config
export function getConfig(): Config {
  return { ...config }
}

export function updateConfig(updates: Partial<Config>): Config {
  config = { ...config, ...updates }
  notifyListeners()
  return config
}

// Estadísticas
export function getStats() {
  const totalProjects = projects.length
  const completedTasks = tasks.filter((t) => t.status === "Completado").length
  const activeMembers = teamMembers.filter((m) => m.isActive).length
  const inProgressProjects = projects.filter((p) => p.status === "En progreso").length

  return {
    totalProjects,
    completedTasks,
    activeMembers,
    inProgressProjects,
  }
}
