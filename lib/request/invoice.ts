import type { RequestSnapshot } from "@/lib/domain/types"

export function invoicePublicPath(snapshot: RequestSnapshot) {
  return `/invoices/${snapshot.invoiceFileName}`
}

export function canDownloadInvoice(snapshot: RequestSnapshot) {
  return snapshot.invoiceAvailable
}

export function buildInvoiceDownloadUrl(snapshot: RequestSnapshot) {
  if (!canDownloadInvoice(snapshot)) {
    return null
  }
  return invoicePublicPath(snapshot)
}