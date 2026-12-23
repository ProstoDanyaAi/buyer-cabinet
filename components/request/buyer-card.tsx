import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { RequestSnapshot } from "@/lib/domain/types"

type BuyerCardProps = {
  snapshot: RequestSnapshot
}

export function BuyerCard({ snapshot }: BuyerCardProps) {
  const { buyer } = snapshot

  return (
    <Card>
      <CardHeader>
        <CardTitle>Покупатель и плательщик</CardTitle>
        <CardDescription>
          Реквизиты для счёта и связи по заявке
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-sm">
        <div className="flex flex-col gap-1">
          <p className="font-medium">{buyer.companyName}</p>
          <p className="text-muted-foreground">
            ИНН {buyer.inn} · КПП {buyer.kpp}
          </p>
          <p className="text-muted-foreground">{buyer.legalAddress}</p>
        </div>
        <Separator />
        <ContactBlock buyer={buyer} />
        {snapshot.payerSameAsBuyer ? (
          <p className="text-muted-foreground">
            Плательщик совпадает с покупателем.
          </p>
        ) : (
          <p className="text-muted-foreground">{snapshot.payerNote}</p>
        )}
      </CardContent>
    </Card>
  )
}

function ContactBlock({
  buyer,
}: {
  buyer: RequestSnapshot["buyer"]
}) {
  return (
    <div className="flex flex-col gap-1">
      {buyer.contactName ? (
        <>
          <p className="text-muted-foreground">Контакт</p>
          <p className="font-medium">{buyer.contactName}</p>
        </>
      ) : null}
      <p className="text-muted-foreground">E-mail</p>
      <p>
        <a
          className="underline-offset-4 hover:underline"
          href={`mailto:${buyer.contactEmail}`}
        >
          {buyer.contactEmail}
        </a>
      </p>
      {buyer.contactPhone ? (
        <p>
          <a
            className="underline-offset-4 hover:underline"
            href={`tel:${buyer.contactPhone.replace(/\s|\(|\)|-/g, "")}`}
          >
            {buyer.contactPhone}
          </a>
        </p>
      ) : null}
    </div>
  )
}