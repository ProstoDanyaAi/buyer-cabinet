"use client"

import { Button } from "@/components/ui/button"
import type { RequestSnapshot } from "@/lib/domain/types"
import {
  buildInvoiceDownloadUrl,
  canDownloadInvoice,
} from "@/lib/request/invoice"
import { FileDownIcon } from "lucide-react"
import { toast } from "sonner"

type InvoiceDownloadProps = {
  snapshot: RequestSnapshot
}

export function InvoiceDownload({ snapshot }: InvoiceDownloadProps) {
  const enabled = canDownloadInvoice(snapshot)
  const href = buildInvoiceDownloadUrl(snapshot)

  return (
    <div className="flex flex-col gap-2 lg:items-end">
      <Button
        type="button"
        disabled={!enabled || !href}
        onClick={() => {
          if (!href) {
            toast.message("Счёт ещё не готов", {
              description: "Документ появится после согласования позиций.",
            })
            return
          }
          const link = document.createElement("a")
          link.href = href
          link.download = snapshot.invoiceFileName
          link.rel = "noopener"
          document.body.append(link)
          link.click()
          link.remove()
          toast.success("Счёт скачивается", {
            description: `${snapshot.invoiceNumber} · ${snapshot.invoiceFileName}`,
          })
        }}
      >
        <FileDownIcon data-icon="inline-start" />
        Скачать счёт (PDF)
      </Button>
      <p className="text-xs text-muted-foreground">
        Счёт {snapshot.invoiceNumber}
        {snapshot.invoiceTrainingNote ? " · учебный документ" : null}
      </p>
    </div>
  )
}