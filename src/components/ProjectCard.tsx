"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Project, deleteProject, getTeamMembers } from "@/lib/store"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const teamMembers = getTeamMembers()

  const handleDelete = () => {
    deleteProject(project.id)
    setShowDelete(false)
  }

  const projectTeamMembers = teamMembers.filter((member) =>
    project.teamMembers.includes(member.userId)
  )

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </div>
            <Badge
              variant={
                project.status === "Completado"
                  ? "default"
                  : project.status === "En revisión"
                  ? "secondary"
                  : "outline"
              }
            >
              {project.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progreso</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                {project.teamMembers.length} miembros
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => setShowDetails(true)}
                >
                  Ver detalles
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setShowDelete(true)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dialog de Detalles */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{project.name}</DialogTitle>
            <DialogDescription>Detalles completos del proyecto</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-1">Descripción</h4>
              <p className="text-sm text-muted-foreground">
                {project.description || "Sin descripción"}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium mb-1">Categoría</h4>
                <p className="text-sm text-muted-foreground capitalize">{project.category}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1">Prioridad</h4>
                <p className="text-sm text-muted-foreground capitalize">{project.priority}</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-1">Estado</h4>
              <Badge>{project.status}</Badge>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Miembros del Equipo</h4>
              <div className="space-y-2">
                {projectTeamMembers.length > 0 ? (
                  projectTeamMembers.map((member) => (
                    <div key={member.userId} className="text-sm flex items-center justify-between p-2 bg-muted rounded">
                      <span className="font-medium">{member.name}</span>
                      <span className="text-muted-foreground">{member.role}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No hay miembros asignados</p>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-1">Fecha de Creación</h4>
              <p className="text-sm text-muted-foreground">
                {new Date(project.createdAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowDetails(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AlertDialog de Eliminar */}
      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Esto eliminará permanentemente el proyecto
              &quot;{project.name}&quot; del sistema.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
