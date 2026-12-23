import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { RequestSnapshot } from "@/lib/domain/types"
import { InfoIcon } from "lucide-react"

type TrainingNoticeProps = {
  snapshot: RequestSnapshot
}

export function TrainingNotice({ snapshot }: TrainingNoticeProps) {
  const payerNote = snapshot.trainingPayerNote ?? snapshot.payerNote
  const invoiceNote = snapshot.invoiceTrainingNote

  if (!payerNote && !invoiceNote) {
    return null
  }

  return (
    <Alert>
      <InfoIcon />
      <AlertTitle>Учебные данные</AlertTitle>
      <AlertDescription className="flex flex-col gap-2">
        {payerNote ? <p>{payerNote}</p> : null}
        {invoiceNote ? <p>{invoiceNote}</p> : null}
      </AlertDescription>
    </Alert>
  )
}