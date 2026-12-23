import type { RequestSnapshot } from "@/lib/domain/types"

function assetPrefix() {
  return process.env.NEXT_PUBLIC_BASE_PATH ?? ""
}

export function invoicePublicPath(snapshot: RequestSnapshot) {
  return `${assetPrefix()}/invoices/${snapshot.invoiceFileName}`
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