import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { InvoiceDownload } from "@/components/request/invoice-download"
import { getDefaultScenario } from "@/lib/data/demo-scenarios"

describe("InvoiceDownload", () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })
  it("disables the button when invoice is not available", () => {
    const snapshot = {
      ...getDefaultScenario().snapshot,
      invoiceAvailable: false,
    }
    render(<InvoiceDownload snapshot={snapshot} />)
    expect(
      screen.getByRole("button", { name: /скачать счёт/i }),
    ).toBeDisabled()
  })

  it("starts download when invoice is available", async () => {
    const user = userEvent.setup()
    const snapshot = getDefaultScenario().snapshot
    const link = document.createElement("a")
    const click = vi.spyOn(link, "click").mockImplementation(() => {})
    const remove = vi.spyOn(link, "remove").mockImplementation(() => {})
    const create = document.createElement.bind(document)
    const createElement = vi
      .spyOn(document, "createElement")
      .mockImplementation((tagName, options) => {
        if (tagName === "a") {
          return link
        }
        return create(tagName, options)
      })

    render(<InvoiceDownload snapshot={snapshot} />)
    await user.click(screen.getByRole("button", { name: /скачать счёт/i }))

    expect(createElement).toHaveBeenCalledWith("a")
    expect(link.getAttribute("href")).toContain("schet-ZR-2025-1847.pdf")
    expect(click).toHaveBeenCalled()
    expect(remove).toHaveBeenCalled()

    createElement.mockRestore()
  })
})