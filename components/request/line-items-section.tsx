import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { LineItem } from "@/lib/domain/types"
import { formatRub, formatUnitPrice } from "@/lib/format/money"

type LineItemsSectionProps = {
  items: LineItem[]
}

export function LineItemsSection({ items }: LineItemsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Позиции заявки</CardTitle>
        <CardDescription>
          Слева — как вы указали в заявке, справа — предложение поставщика
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Ваша номенклатура</TableHead>
                <TableHead className="w-[40%]">Предложение поставщика</TableHead>
                <TableHead className="text-right">Кол-во</TableHead>
                <TableHead className="text-right">Цена</TableHead>
                <TableHead className="text-right">Сумма</TableHead>
                <TableHead>Отгрузка</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="align-top">
                    <LineRequestedCell item={item} />
                  </TableCell>
                  <TableCell className="align-top">
                    <LineSupplierCell item={item} />
                  </TableCell>
                  <TableCell className="text-right align-top whitespace-nowrap">
                    {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell className="text-right align-top whitespace-nowrap">
                    {item.unitPrice != null ? formatUnitPrice(item.unitPrice) : "—"}
                  </TableCell>
                  <TableCell className="text-right align-top whitespace-nowrap font-medium">
                    {item.lineTotal != null ? formatRub(item.lineTotal) : "—"}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {item.shipmentNote ?? "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex flex-col gap-4 md:hidden">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-lg border p-4"
            >
              <LineRequestedCell item={item} />
              <LineSupplierCell item={item} />
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <DtLabel label="Количество" />
                <dd className="text-right">
                  {item.quantity} {item.unit}
                </dd>
                <DtLabel label="Цена" />
                <dd className="text-right">
                  {item.unitPrice != null ? formatUnitPrice(item.unitPrice) : "—"}
                </dd>
                <DtLabel label="Сумма" />
                <dd className="text-right font-medium">
                  {item.lineTotal != null ? formatRub(item.lineTotal) : "—"}
                </dd>
                <DtLabel label="Отгрузка" />
                <dd className="col-span-2 text-muted-foreground">
                  {item.shipmentNote ?? "—"}
                </dd>
              </dl>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function DtLabel({ label }: { label: string }) {
  return <dt className="text-muted-foreground">{label}</dt>
}

function LineRequestedCell({ item }: { item: LineItem }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-muted-foreground">Ваша заявка</p>
      <p className="font-medium text-pretty">{item.requestedName}</p>
      {item.requestedSku ? (
        <p className="text-xs text-muted-foreground">{item.requestedSku}</p>
      ) : null}
    </div>
  )
}

function LineSupplierCell({ item }: { item: LineItem }) {
  if (item.status === "pending") {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted-foreground">Предложение поставщика</p>
        <Badge variant="outline">Ожидает подбора</Badge>
        <p className="text-sm text-muted-foreground">
          Менеджер подбирает аналог. Позиция не войдёт в итог, пока нет цены.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-muted-foreground">Предложение поставщика</p>
      <p className="font-medium text-pretty">{item.supplierName}</p>
      <p className="text-xs text-muted-foreground">{item.supplierSku}</p>
    </div>
  )
}