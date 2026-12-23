import { CustomerActionAlert } from "@/components/request/customer-action-alert"
import { BuyerCard } from "@/components/request/buyer-card"
import { InvoiceDownload } from "@/components/request/invoice-download"
import { LineItemsSection } from "@/components/request/line-items-section"
import { OrderSummary } from "@/components/request/order-summary"
import { RequestHeader } from "@/components/request/request-header"
import { TrainingNotice } from "@/components/request/training-notice"
import { ScenarioSwitcher } from "@/components/request/scenario-switcher"
import { StatusTrack } from "@/components/request/status-track"
import type { DemoScenario } from "@/lib/domain/types"
import { Suspense } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type RequestCabinetProps = {
  scenario: DemoScenario
}

export function RequestCabinet({ scenario }: RequestCabinetProps) {
  const { snapshot } = scenario

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-6">
      <header className="flex flex-col gap-6 border-b pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <RequestHeader snapshot={snapshot} />
          <InvoiceDownload snapshot={snapshot} />
        </div>
        <Suspense fallback={null}>
          <ScenarioSwitcher currentId={scenario.id} />
        </Suspense>
        <p className="max-w-3xl text-sm text-muted-foreground">
          {scenario.description}
        </p>
      </header>

      <TrainingNotice snapshot={snapshot} />
      <CustomerActionAlert kind={snapshot.customerAction} />

      <div className="grid gap-6 lg:grid-cols-2">
        <StatusTrack
          mode="processing"
          title="Обработка заявки"
          description="Внутренний процесс торговой компании — что происходит с вашим заказом"
          currentProcessing={snapshot.processingStage}
        />
        <StatusTrack
          mode="payment"
          title="Оплата"
          description="Отдельный процесс: счёт и платёж не дублируют этапы подбора"
          currentPayment={snapshot.paymentStage}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <LineItemsSection items={snapshot.lineItems} />
        <div className="flex flex-col gap-6">
          <OrderSummary items={snapshot.lineItems} />
          <BuyerCard snapshot={snapshot} />
          <Card>
            <CardHeader>
              <CardTitle>Что дальше</CardTitle>
              <CardDescription>Типовой сценарий для покупателя</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              После подбора всех позиций менеджер согласует итоговую спецификацию.
              Затем вы получите счёт на оплату; статус оплаты отображается отдельно
              от этапов подбора товаров.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}