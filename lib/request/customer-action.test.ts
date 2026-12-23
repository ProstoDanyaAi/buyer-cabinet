import { describe, expect, it } from "vitest"
import {
  customerActionDescription,
  customerActionTitle,
} from "@/lib/request/customer-action"

describe("customerActionTitle", () => {
  it("returns null when no action is required", () => {
    expect(customerActionTitle("none")).toBeNull()
  })

  it("returns titles for actionable states", () => {
    expect(customerActionTitle("confirm_proposal")).toBeTruthy()
    expect(customerActionTitle("pay_invoice")).toBeTruthy()
  })
})

describe("customerActionDescription", () => {
  it("provides descriptions only for actionable states", () => {
    expect(customerActionDescription("none")).toBeNull()
    expect(customerActionDescription("pay_invoice")).toMatch(/оплат/i)
  })
})