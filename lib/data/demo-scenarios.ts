import { BASE_LINE_ITEMS } from "@/lib/data/base-line-items"
import type { DemoScenario, RequestSnapshot } from "@/lib/domain/types"

const BUYER = {
  companyName: 'ООО «Северо-Западные электросети»',
  inn: "7812345678",
  kpp: "781201001",
  legalAddress: "197101, г. Санкт-Петербург, ул. Большая Монетная, д. 21, лит. А",
  contactName: "Ирина Волкова",
  contactEmail: "zakupki@sz-electro.example",
  contactPhone: "+7 (812) 555-12-40",
}

function baseSnapshot(
  overrides: Partial<RequestSnapshot>,
): RequestSnapshot {
  return {
    id: "req-88412",
    number: "ЗР-2025-1847",
    createdAt: "2025-12-18T10:24:00+03:00",
    buyer: BUYER,
    payerSameAsBuyer: true,
    managerName: "Алексей Морозов",
    managerEmail: "a.morozov@trade-supply.example",
    processingStage: "sourcing",
    paymentStage: "not_started",
    customerAction: "none",
    invoiceFileName: "schet-ZR-2025-1847.pdf",
    invoiceAvailable: true,
    lineItems: BASE_LINE_ITEMS,
    ...overrides,
  }
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "sourcing_partial",
    label: "Подбор: 9 из 10 позиций",
    description:
      "Основной учебный кейс — одна позиция ещё не подобрана, итог по оценённым строкам.",
    snapshot: baseSnapshot({
      processingStage: "sourcing",
      paymentStage: "not_started",
      customerAction: "none",
      invoiceAvailable: true,
    }),
  },
  {
    id: "just_received",
    label: "Заявка только принята",
    description: "Ранний этап, цены и предложения ещё не отображаются.",
    snapshot: baseSnapshot({
      processingStage: "received",
      paymentStage: "not_started",
      customerAction: "none",
      invoiceAvailable: false,
      lineItems: BASE_LINE_ITEMS.map((item) => ({
        ...item,
        status: "pending" as const,
        supplierName: undefined,
        supplierSku: undefined,
        unitPrice: undefined,
        lineTotal: undefined,
        shipmentNote: undefined,
      })),
    }),
  },
  {
    id: "proposal_review",
    label: "Согласование КП",
    description: "Все позиции подобраны, требуется подтверждение покупателя.",
    snapshot: baseSnapshot({
      processingStage: "proposal",
      paymentStage: "invoice_draft",
      customerAction: "confirm_proposal",
      invoiceAvailable: false,
      lineItems: BASE_LINE_ITEMS.map((item) =>
        item.id === "10"
          ? {
              ...item,
              status: "matched" as const,
              supplierName: "КМИ 4п 40А 230В AC CHINT NXC-25",
              supplierSku: "CHT-NXC25-40AC",
              unitPrice: 3180,
              lineTotal: 19080,
              shipmentNote: "Под заказ, 12 рабочих дней",
            }
          : item,
      ),
    }),
  },
  {
    id: "awaiting_payment",
    label: "Счёт выставлен",
    description: "Отдельный трек оплаты — ожидаем платёж по счёту.",
    snapshot: baseSnapshot({
      processingStage: "confirmed",
      paymentStage: "awaiting_payment",
      customerAction: "pay_invoice",
      invoiceAvailable: true,
      lineItems: BASE_LINE_ITEMS.map((item) =>
        item.id === "10"
          ? {
              ...item,
              status: "matched" as const,
              supplierName: "КМИ 4п 40А 230В AC CHINT NXC-25",
              supplierSku: "CHT-NXC25-40AC",
              unitPrice: 3180,
              lineTotal: 19080,
              shipmentNote: "Под заказ, 12 рабочих дней",
            }
          : item,
      ),
    }),
  },
  {
    id: "paid",
    label: "Оплачено, подготовка отгрузки",
    description: "Оплата получена, заявка переходит к исполнению.",
    snapshot: baseSnapshot({
      processingStage: "shipment",
      paymentStage: "paid",
      customerAction: "none",
      invoiceAvailable: true,
      lineItems: BASE_LINE_ITEMS.map((item) =>
        item.id === "10"
          ? {
              ...item,
              status: "matched" as const,
              supplierName: "КМИ 4п 40А 230В AC CHINT NXC-25",
              supplierSku: "CHT-NXC25-40AC",
              unitPrice: 3180,
              lineTotal: 19080,
              shipmentNote: "Под заказ, 12 рабочих дней",
            }
          : item,
      ),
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