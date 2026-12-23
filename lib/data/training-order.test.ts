import { describe, expect, it } from "vitest"
import {
  TRAINING_ORDER,
  createBaseSnapshot,
  mapTrainingLineItems,
} from "@/lib/data/training-order"

describe("TRAINING_ORDER", () => {
  it("loads official assignment materials", () => {
    expect(TRAINING_ORDER.number).toBe("853933")
    expect(TRAINING_ORDER.invoice.filename).toBe("invoice-demo.pdf")
    expect(TRAINING_ORDER.processedCount).toBe(9)
    expect(TRAINING_ORDER.totalCount).toBe(10)
  })
})

describe("createBaseSnapshot", () => {
  it("maps payer and invoice fields", () => {
    const snapshot = createBaseSnapshot()
    expect(snapshot.buyer.companyName).toBe("ООО Учебный покупатель")
    expect(snapshot.invoiceNumber).toBe("DEMO-853933")
    expect(snapshot.invoiceFileName).toBe("invoice-demo.pdf")
    expect(mapTrainingLineItems()).toHaveLength(10)
  })
})