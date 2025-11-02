"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { getConfig, updateConfig, subscribe } from "@/lib/store"

export function ConfigurationForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [config, setConfig] = useState(getConfig())

  useEffect(() => {
    const unsubscribe = subscribe(() => {
      setConfig(getConfig())
    })
    return unsubscribe
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)

    // Simular petición al backend
    await new Promise((resolve) => setTimeout(resolve, 1000))

    updateConfig(config)
    setSuccess(true)
    setLoading(false)

    setTimeout(() => {
      setSuccess(false)
    }, 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración General</CardTitle>
        <CardDescription>
          Administra las preferencias y configuraciones de tu cuenta
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {success && (
            <Alert className="bg-green-50 text-green-900 border-green-200">
              <AlertDescription>¡Configuración guardada exitosamente!</AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="theme">Tema de la Aplicación</Label>
              <Select
                value={config.theme}
                onValueChange={(value) => setConfig({ ...config, theme: value })}
                disabled={loading}
              >
                <SelectTrigger id="theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Claro</SelectItem>
                  <SelectItem value="dark">Oscuro</SelectItem>
                  <SelectItem value="auto">Automático</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Selecciona el tema de color de la interfaz
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="language">Idioma</Label>
              <Select
                value={config.language}
                onValueChange={(value) => setConfig({ ...config, language: value })}
                disabled={loading}
              >
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Idioma de la interfaz de usuario
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="timezone">Zona Horaria</Label>
              <Select
                value={config.timezone}
                onValueChange={(value) => setConfig({ ...config, timezone: value })}
                disabled={loading}
              >
                <SelectTrigger id="timezone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Europe/Madrid">Europa/Madrid (GMT+1)</SelectItem>
                  <SelectItem value="America/New_York">América/Nueva York (GMT-5)</SelectItem>
                  <SelectItem value="America/Los_Angeles">América/Los Ángeles (GMT-8)</SelectItem>
                  <SelectItem value="Asia/Tokyo">Asia/Tokio (GMT+9)</SelectItem>
                  <SelectItem value="Australia/Sydney">Australia/Sídney (GMT+11)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Zona horaria para fechas y horarios
              </p>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-4">Notificaciones</h4>
              
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications">Notificaciones Push</Label>
                  <p className="text-sm text-muted-foreground">
                    Recibe notificaciones en tiempo real sobre actualizaciones
                  </p>
                </div>
                <Switch
                  id="notifications"
                  checked={config.notifications}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, notifications: checked })
                  }
                  disabled={loading}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="emailAlerts">Alertas por Email</Label>
                  <p className="text-sm text-muted-foreground">
                    Recibe emails sobre tareas y proyectos importantes
                  </p>
                </div>
                <Switch
                  id="emailAlerts"
                  checked={config.emailAlerts}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, emailAlerts: checked })
                  }
                  disabled={loading}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-4">Preferencias de Visualización</h4>
              
              <div className="grid gap-2">
                <Label htmlFor="itemsPerPage">Elementos por Página</Label>
                <Input
                  id="itemsPerPage"
                  type="number"
                  min="5"
                  max="50"
                  defaultValue="10"
                  disabled={loading}
                />
                <p className="text-sm text-muted-foreground">
                  Número de elementos a mostrar en tablas y listas
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" disabled={loading}>
              Restaurar Valores por Defecto
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Guardando...
                </>
              ) : (
                "Guardar Cambios"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
