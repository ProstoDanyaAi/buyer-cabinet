import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  PAYMENT_STAGES,
  PROCESSING_STAGES,
  isPaymentComplete,
  isPaymentCurrent,
  isProcessingComplete,
  isProcessingCurrent,
} from "@/lib/domain/stages"
import type { PaymentStageId, ProcessingStageId } from "@/lib/domain/types"
import { CheckIcon } from "lucide-react"

type StatusTrackProps = {
  title: string
  description: string
  currentProcessing?: ProcessingStageId
  currentPayment?: PaymentStageId
  mode: "processing" | "payment"
}

export function StatusTrack({
  title,
  description,
  currentProcessing,
  currentPayment,
  mode,
}: StatusTrackProps) {
  const stages =
    mode === "processing" ? PROCESSING_STAGES : PAYMENT_STAGES

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col gap-0">
          {stages.map((stage, index) => {
            const complete =
              mode === "processing" && currentProcessing
                ? isProcessingComplete(stage.id as ProcessingStageId, currentProcessing)
                : mode === "payment" && currentPayment
                  ? isPaymentComplete(stage.id as PaymentStageId, currentPayment)
                  : false
            const current =
              mode === "processing" && currentProcessing
                ? isProcessingCurrent(stage.id as ProcessingStageId, currentProcessing)
                : mode === "payment" && currentPayment
                  ? isPaymentCurrent(stage.id as PaymentStageId, currentPayment)
                  : false
            const upcoming = !complete && !current

            return (
              <li key={stage.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                      complete && "border-primary bg-primary text-primary-foreground",
                      current && "border-primary bg-primary/15 text-foreground",
                      upcoming && "border-border bg-muted text-muted-foreground",
                    )}
                  >
                    {complete ? <CheckIcon /> : index + 1}
                  </span>
                  {index < stages.length - 1 ? (
                    <span
                      className={cn(
                        "my-1 w-px flex-1 min-h-8",
                        complete ? "bg-primary" : "bg-border",
                      )}
                    />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1 pb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{stage.title}</p>
                    {current ? <Badge>Сейчас</Badge> : null}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}