import type { CustomerActionKind } from "@/lib/domain/types"

export function customerActionTitle(kind: CustomerActionKind) {
  switch (kind) {
    case "confirm_proposal":
      return "Требуется ваше согласование"
    case "pay_invoice":
      return "Требуется оплата"
    default:
      return null
  }
}

export function customerActionDescription(kind: CustomerActionKind) {
  switch (kind) {
    case "confirm_proposal":
      return "Проверьте подобранные позиции и подтвердите коммерческое предложение менеджеру."
    case "pay_invoice":
      return "Скачайте счёт и оплатите по безналичным реквизитам. После оплаты статус обновится автоматически."
    default:
      return null
  }
}