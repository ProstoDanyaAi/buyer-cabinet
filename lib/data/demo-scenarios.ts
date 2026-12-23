import {
  TRAINING_ORDER,
  createBaseSnapshot,
  mapTrainingLineItems,
  mapTrainingLineItemsWithItem10Matched,
} from "@/lib/data/training-order"
import type { DemoScenario, RequestSnapshot } from "@/lib/domain/types"

function pendingAllLineItems() {
  return mapTrainingLineItems().map((item) => ({
    ...item,
    status: "pending" as const,
    supplierName: undefined,
    supplierSku: undefined,
    unitPrice: undefined,
    lineTotal: undefined,
    shipmentNote: undefined,
  }))
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "sourcing_partial",
    label: `Подбор: ${TRAINING_ORDER.processedCount} из ${TRAINING_ORDER.totalCount} позиций`,
    description: TRAINING_ORDER.processingNote,
    snapshot: createBaseSnapshot({
      processingStage: "sourcing",
      paymentStage: "not_started",
      customerAction: "none",
      invoiceAvailable: true,
    }),
  },
  {
    id: "just_received",
    label: "Заявка только принята",
    description: "Ранний этап — подбор ещё не отражён в спецификации.",
    snapshot: createBaseSnapshot({
      processingStage: "received",
      paymentStage: "not_started",
      customerAction: "none",
      invoiceAvailable: false,
      lineItems: pendingAllLineItems(),
    }),
  },
  {
    id: "proposal_review",
    label: "Согласование КП",
    description:
      "Все позиции подобраны, включая тройник DN160/110 — требуется подтверждение.",
    snapshot: createBaseSnapshot({
      processingStage: "proposal",
      paymentStage: "invoice_draft",
      customerAction: "confirm_proposal",
      invoiceAvailable: false,
      lineItems: mapTrainingLineItemsWithItem10Matched(),
    }),
  },
  {
    id: "awaiting_payment",
    label: "Счёт выставлен",
    description: `Учебный счёт ${TRAINING_ORDER.invoice.number} готов к оплате.`,
    snapshot: createBaseSnapshot({
      processingStage: "confirmed",
      paymentStage: "awaiting_payment",
      customerAction: "pay_invoice",
      invoiceAvailable: true,
      lineItems: mapTrainingLineItemsWithItem10Matched(),
    }),
  },
  {
    id: "paid",
    label: "Оплачено",
    description: "Платёж получен, готовим отгрузку по согласованным позициям.",
    snapshot: createBaseSnapshot({
      processingStage: "shipment",
      paymentStage: "paid",
      customerAction: "none",
      invoiceAvailable: true,
      lineItems: mapTrainingLineItemsWithItem10Matched(),
    }),
  },
]

export const DEFAULT_SCENARIO_ID = "sourcing_partial" as const

export function getScenarioById(id: string) {
  return DEMO_SCENARIOS.find((scenario) => scenario.id === id)
}

export function getDefaultScenario() {
  return DEMO_SCENARIOS.find((s) => s.id === DEFAULT_SCENARIO_ID)!
}