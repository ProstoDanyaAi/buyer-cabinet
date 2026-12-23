import { describe, expect, it } from "vitest"
import {
  isPaymentComplete,
  isPaymentCurrent,
  isProcessingComplete,
  isProcessingCurrent,
  paymentIndex,
  processingIndex,
} from "@/lib/domain/stages"

describe("processingIndex", () => {
  it("orders processing stages", () => {
    expect(processingIndex("received")).toBeLessThan(processingIndex("sourcing"))
    expect(processingIndex("sourcing")).toBeLessThan(processingIndex("proposal"))
  })
})

describe("processing state helpers", () => {
  it("marks completed and current stages", () => {
    expect(isProcessingComplete("received", "sourcing")).toBe(true)
    expect(isProcessingCurrent("sourcing", "sourcing")).toBe(true)
    expect(isProcessingComplete("proposal", "sourcing")).toBe(false)
  })
})

describe("payment state helpers", () => {
  it("keeps payment flow independent from processing", () => {
    expect(paymentIndex("not_started")).toBeLessThan(
      paymentIndex("awaiting_payment"),
    )
    expect(isPaymentCurrent("awaiting_payment", "awaiting_payment")).toBe(true)
    expect(isPaymentComplete("not_started", "paid")).toBe(true)
  })
})