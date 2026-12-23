import { describe, expect, it } from "vitest"
import { mapTrainingLineItems } from "@/lib/data/training-order"
import {
  EXPECTED_PRICED_TOTAL,
  countMatchedLines,
  countPendingLines,
  sumPricedLines,
} from "@/lib/request/calculations"

describe("sumPricedLines", () => {
  it("matches training order total for evaluated lines", () => {
    const items = mapTrainingLineItems()
    expect(sumPricedLines(items)).toBe(EXPECTED_PRICED_TOTAL)
    expect(EXPECTED_PRICED_TOTAL).toBe(131_786)
  })
})

describe("line counters", () => {
  it("reflects nine matched and one pending in materials", () => {
    const items = mapTrainingLineItems()
    expect(countMatchedLines(items)).toBe(9)
    expect(countPendingLines(items)).toBe(1)
    expect(items).toHaveLength(10)
  })
})