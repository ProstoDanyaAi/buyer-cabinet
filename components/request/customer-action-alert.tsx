import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { CustomerActionKind } from "@/lib/domain/types"
import {
  customerActionDescription,
  customerActionTitle,
} from "@/lib/request/customer-action"
import { CircleAlertIcon } from "lucide-react"

type CustomerActionAlertProps = {
  kind: CustomerActionKind
}

export function CustomerActionAlert({ kind }: CustomerActionAlertProps) {
  const title = customerActionTitle(kind)
  const description = customerActionDescription(kind)

  if (!title || !description) {
    return null
  }

  return (
    <Alert>
      <CircleAlertIcon />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  )
}