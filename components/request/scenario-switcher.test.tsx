import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { ScenarioSwitcher } from "@/components/request/scenario-switcher"

const replace = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams("scenario=sourcing_partial"),
}))

describe("ScenarioSwitcher", () => {
  it("updates the scenario query param on selection", async () => {
    const user = userEvent.setup()
    render(<ScenarioSwitcher currentId="sourcing_partial" />)

    const trigger = screen.getByRole("combobox")
    await user.click(trigger)
    await user.click(screen.getByRole("option", { name: /счёт выставлен/i }))

    expect(replace).toHaveBeenCalledWith(
      "/?scenario=awaiting_payment",
      expect.objectContaining({ scroll: false }),
    )
  })
})