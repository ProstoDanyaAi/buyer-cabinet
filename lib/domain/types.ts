export type LineItemStatus = "matched" | "pending"

export type LineItem = {
  id: string
  requestedName: string
  requestedSku: string
  quantity: number
  unit: string
  status: LineItemStatus
  supplierName?: string
  supplierSku?: string
  unitPrice?: number
  lineTotal?: number
  shipmentNote?: string
}

export type BuyerProfile = {
  companyName: string
  inn: string
  kpp: string
  legalAddress: string
  contactName?: string
  contactEmail: string
  contactPhone?: string
}

export type ProcessingStageId =
  | "received"
  | "validation"
  | "sourcing"
  | "proposal"
  | "confirmed"
  | "shipment"

export type PaymentStageId =
  | "not_started"
  | "invoice_draft"
  | "awaiting_payment"
  | "paid"

export type ProcessingStage = {
  id: ProcessingStageId
  title: string
  description: string
}

export type PaymentStage = {
  id: PaymentStageId
  title: string
  description: string
}

export type CustomerActionKind = "none" | "confirm_proposal" | "pay_invoice"

export type RequestSnapshot = {
  id: string
  number: string
  createdAt: string
  buyer: BuyerProfile
  payerSameAsBuyer: boolean
  payerNote?: string
  trainingPayerNote?: string
  processingNote?: string
  processingStage: ProcessingStageId
  paymentStage: PaymentStageId
  customerAction: CustomerActionKind
  invoiceNumber: string
  invoiceTrainingNote?: string
  invoiceFileName: string
  invoiceAvailable: boolean
  lineItems: LineItem[]
}

export type DemoScenarioId =
  | "sourcing_partial"
  | "proposal_review"
  | "awaiting_payment"
  | "paid"
  | "just_received"

export type DemoScenario = {
  id: DemoScenarioId
  label: string
  description: string
  snapshot: RequestSnapshot
}