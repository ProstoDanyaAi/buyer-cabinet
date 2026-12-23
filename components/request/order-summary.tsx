import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { LineItem } from "@/lib/domain/types"
import { formatRub } from "@/lib/format/money"
import {
  countMatchedLines,
  countPendingLines,
  sumPricedLines,
} from "@/lib/request/calculations"

type OrderSummaryProps = {
  items: LineItem[]
}

export function OrderSummary({ items }: OrderSummaryProps) {
  const pricedTotal = sumPricedLines(items)
  const matched = countMatchedLines(items)
  const pending = countPendingLines(items)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Итог по заявке</CardTitle>
        <CardDescription>
          Сумма только по позициям с согласованной ценой
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-sm">
        <SummaryRow
          label="Подобрано позиций"
          value={`${matched} из ${items.length}`}
        />
        {pending > 0 ? (
          <p className="text-muted-foreground">
            {pending} поз. без предложения — итоговая сумма изменится после
            подбора.
          </p>
        ) : null}
        <Separator />
        <SummaryRow
          label="Промежуточный итог"
          value={formatRub(pricedTotal)}
          emphasis
        />
        <p className="text-xs text-muted-foreground">
          Не является офертой до согласования всех строк и выставления счёта.
        </p>
      </CardContent>
    </Card>
  )
}

function SummaryRow({
  label,
  value,
  emphasis,
}: {
  label: string
  value: string
  emphasis?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className={emphasis ? "text-lg font-semibold" : "font-medium"}>
        {value}
      </span>
    </div>
  )
}