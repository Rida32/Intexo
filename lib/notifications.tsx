import { toast } from "sonner"
import { CheckCircle2, AlertCircle } from "lucide-react"

/**
 * Reusable notification utility for consistent application feedback.
 * Focused on professional, subtle delivery.
 */
export const notifications = {
  success: (message: string) => {
    toast.success(message, {
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
      description: "Operazione completata con successo.",
    })
  },
  error: (message: string) => {
    toast.error(message, {
      icon: <AlertCircle className="h-5 w-5 text-red-500" />,
      description: "Si è verificato un errore. Riprova più tardi.",
    })
  },
  info: (message: string) => {
    toast(message)
  }
}
