import { Badge } from "@/components/ui/badge"
import type { RequestSnapshot } from "@/lib/domain/types"
import { formatDateTimeRu } from "@/lib/format/date"

type RequestHeaderProps = {
  snapshot: RequestSnapshot
}

export function RequestHeader({ snapshot }: RequestHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Заявка № {snapshot.number}
        </h1>
        <Badge variant="secondary">Личный кабинет покупателя</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        Зарегистрирована {formatDateTimeRu(snapshot.createdAt)}
      </p>
      {snapshot.processingNote ? (
        <p className="max-w-3xl text-sm text-muted-foreground">
          {snapshot.processingNote}
        </p>
      ) : null}
    </div>
  )
}