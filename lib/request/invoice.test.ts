import { describe, expect, it } from "vitest"
import { getDefaultScenario } from "@/lib/data/demo-scenarios"
import {
  buildInvoiceDownloadUrl,
  canDownloadInvoice,
  invoicePublicPath,
} from "@/lib/request/invoice"

describe("canDownloadInvoice", () => {
  it("allows download when invoice is flagged available", () => {
    const snapshot = getDefaultScenario().snapshot
    expect(canDownloadInvoice(snapshot)).toBe(true)
  })

  it("blocks download in early scenario", () => {
    const snapshot = {
      ...getDefaultScenario().snapshot,
      invoiceAvailable: false,
    }
    expect(canDownloadInvoice(snapshot)).toBe(false)
    expect(buildInvoiceDownloadUrl(snapshot)).toBeNull()
  })
})

describe("buildInvoiceDownloadUrl", () => {
  it("returns public path for available invoice", () => {
    const snapshot = getDefaultScenario().snapshot
    expect(buildInvoiceDownloadUrl(snapshot)).toBe(
      invoicePublicPath(snapshot),
    )
    expect(buildInvoiceDownloadUrl(snapshot)).toBe(
      "/invoices/schet-ZR-2025-1847.pdf",
    )
  })
})