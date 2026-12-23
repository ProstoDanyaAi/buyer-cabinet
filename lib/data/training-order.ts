import orderJson from "@/data/order.json"
import type { LineItem, RequestSnapshot } from "@/lib/domain/types"

export type TrainingOrderItem = {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: "matched" | "pending"
}

export type TrainingOrder = {
  number: string
  paymentStatus: string
  processedCount: number
  totalCount: number
  currency: string
  totalKopecks: number
  payer: {
    name: string
    inn: string
    kpp: string
    address: string
    email: string
    isFictional: boolean
    note: string
  }
  invoice: {
    number: string
    filename: string
    url: string
    isTraining: boolean
    note: string
  }
  items: TrainingOrderItem[]
  processingNote: string
}

export const TRAINING_ORDER = orderJson as TrainingOrder

export const TRAINING_TOTAL_RUB = TRAINING_ORDER.totalKopecks / 100

export function kopecksToRub(kopecks: number | null | undefined) {
  if (kopecks == null) {
    return undefined
  }
  return kopecks / 100
}

export function mapTrainingItem(item: TrainingOrderItem): LineItem {
  return {
    id: String(item.id),
    requestedName: item.clientName,
    requestedSku: "",
    quantity: item.quantity,
    unit: item.unit,
    status: item.status,
    supplierName: item.supplierName ?? undefined,
    supplierSku: item.supplierSku ?? undefined,
    unitPrice: kopecksToRub(item.unitPriceKopecks),
    lineTotal: kopecksToRub(item.lineTotalKopecks),
    shipmentNote: item.shippingEta ?? undefined,
  }
}

export function mapTrainingLineItems(items: TrainingOrderItem[] = TRAINING_ORDER.items) {
  return items.map(mapTrainingItem)
}

export const ITEM_10_DEMO_MATCH: Partial<TrainingOrderItem> = {
  status: "matched",
  supplierName:
    "Тройник ПВХ переходной для наружной канализации DN160×110, 45°",
  supplierSku: "DEMO-010",
  unitPriceKopecks: 156_900,
  lineTotalKopecks: 627_600,
  shippingEta: "5-7 рабочих дней после оплаты",
}

export function mapTrainingLineItemsWithItem10Matched() {
  return mapTrainingLineItems(
    TRAINING_ORDER.items.map((item) =>
      item.id === 10 ? { ...item, ...ITEM_10_DEMO_MATCH } : item,
    ),
  )
}

export function createBaseSnapshot(
  overrides: Partial<RequestSnapshot> = {},
): RequestSnapshot {
  const order = TRAINING_ORDER
  return {
    id: `req-${order.number}`,
    number: order.number,
    createdAt: "2025-12-19T09:00:00+03:00",
    buyer: {
      companyName: order.payer.name,
      inn: order.payer.inn,
      kpp: order.payer.kpp,
      legalAddress: order.payer.address,
      contactName: "Ответственный за закупки",
      contactEmail: order.payer.email,
    },
    payerSameAsBuyer: true,
    payerNote: order.payer.note,
    trainingPayerNote: order.payer.isFictional ? order.payer.note : undefined,
    processingNote: order.processingNote,
    processingStage: "sourcing",
    paymentStage: "not_started",
    customerAction: "none",
    invoiceNumber: order.invoice.number,
    invoiceFileName: order.invoice.filename,
    invoiceTrainingNote: order.invoice.isTraining ? order.invoice.note : undefined,
    invoiceAvailable: true,
    lineItems: mapTrainingLineItems(),
    ...overrides,
  }
}