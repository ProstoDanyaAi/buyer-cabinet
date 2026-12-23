import type {
  PaymentStage,
  PaymentStageId,
  ProcessingStage,
  ProcessingStageId,
} from "@/lib/domain/types"

export const PROCESSING_STAGES: ProcessingStage[] = [
  {
    id: "received",
    title: "Заявка принята",
    description: "Документ зарегистрирован в учётной системе.",
  },
  {
    id: "validation",
    title: "Проверка спецификации",
    description: "Уточняем номенклатуру, единицы измерения и сроки.",
  },
  {
    id: "sourcing",
    title: "Подбор у поставщиков",
    description: "Ищем предложения и сроки отгрузки по каждой позиции.",
  },
  {
    id: "proposal",
    title: "Коммерческое предложение",
    description: "Формируем цены и условия для согласования.",
  },
  {
    id: "confirmed",
    title: "Согласовано",
    description: "Спецификация утверждена, готовим отгрузку.",
  },
  {
    id: "shipment",
    title: "Отгрузка",
    description: "Передаём заказ в логистику и отслеживаем поставку.",
  },
]

export const PAYMENT_STAGES: PaymentStage[] = [
  {
    id: "not_started",
    title: "Оплата не требуется",
    description: "Счёт появится после согласования позиций и суммы.",
  },
  {
    id: "invoice_draft",
    title: "Счёт формируется",
    description: "Бухгалтерия готовит счёт на оплату.",
  },
  {
    id: "awaiting_payment",
    title: "Ожидает оплаты",
    description: "Скачайте счёт и оплатите по реквизитам.",
  },
  {
    id: "paid",
    title: "Оплачено",
    description: "Платёж получен, продолжаем исполнение заявки.",
  },
]

const PROCESSING_ORDER: ProcessingStageId[] = [
  "received",
  "validation",
  "sourcing",
  "proposal",
  "confirmed",
  "shipment",
]

const PAYMENT_ORDER: PaymentStageId[] = [
  "not_started",
  "invoice_draft",
  "awaiting_payment",
  "paid",
]

export function processingIndex(stage: ProcessingStageId) {
  return PROCESSING_ORDER.indexOf(stage)
}

export function paymentIndex(stage: PaymentStageId) {
  return PAYMENT_ORDER.indexOf(stage)
}

export function isProcessingComplete(
  stage: ProcessingStageId,
  current: ProcessingStageId,
) {
  return processingIndex(stage) < processingIndex(current)
}

export function isProcessingCurrent(
  stage: ProcessingStageId,
  current: ProcessingStageId,
) {
  return stage === current
}

export function isPaymentComplete(stage: PaymentStageId, current: PaymentStageId) {
  return paymentIndex(stage) < paymentIndex(current)
}

export function isPaymentCurrent(stage: PaymentStageId, current: PaymentStageId) {
  return stage === current
}