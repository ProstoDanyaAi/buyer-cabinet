import type { LineItem } from "@/lib/domain/types"

export const EXPECTED_PRICED_TOTAL = 131_786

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