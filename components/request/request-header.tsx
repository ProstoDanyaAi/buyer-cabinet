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
          Заявка {snapshot.number}
        </h1>
        <Badge variant="secondary">Личный кабинет покупателя</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        Создана {formatDateTimeRu(snapshot.createdAt)} · ваш менеджер{" "}
        <span className="text-foreground">{snapshot.managerName}</span> (
        <a
          className="text-foreground underline-offset-4 hover:underline"
          href={`mailto:${snapshot.managerEmail}`}
        >
          {snapshot.managerEmail}
        </a>
        )
      </p>
    </div>
  )
}