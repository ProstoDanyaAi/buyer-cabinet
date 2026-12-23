import type { LineItem } from "@/lib/domain/types"
import { TRAINING_TOTAL_RUB } from "@/lib/data/training-order"

export const EXPECTED_PRICED_TOTAL = TRAINING_TOTAL_RUB

export function isPricedLine(item: LineItem) {
  return item.status === "matched" && item.lineTotal != null
}

export function countMatchedLines(items: LineItem[]) {
  return items.filter((item) => item.status === "matched").length
}

export function countPendingLines(items: LineItem[]) {
  return items.filter((item) => item.status === "pending").length
}

export function sumPricedLines(items: LineItem[]) {
  return items.reduce((sum, item) => {
    if (!isPricedLine(item)) {
      return sum
    }
    return sum + (item.lineTotal ?? 0)
  }, 0)
}