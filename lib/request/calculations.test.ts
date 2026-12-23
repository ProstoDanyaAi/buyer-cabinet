import { describe, expect, it } from "vitest"
import { BASE_LINE_ITEMS } from "@/lib/data/base-line-items"
import {
  EXPECTED_PRICED_TOTAL,
  countMatchedLines,
  countPendingLines,
  sumPricedLines,
} from "@/lib/request/calculations"

describe("sumPricedLines", () => {
  it("sums only matched lines with totals", () => {
    expect(sumPricedLines(BASE_LINE_ITEMS)).toBe(EXPECTED_PRICED_TOTAL)
  })
})

describe("line counters", () => {
  it("counts matched and pending lines in the primary fixture", () => {
    expect(countMatchedLines(BASE_LINE_ITEMS)).toBe(9)
    expect(countPendingLines(BASE_LINE_ITEMS)).toBe(1)
    expect(BASE_LINE_ITEMS).toHaveLength(10)
  })
})