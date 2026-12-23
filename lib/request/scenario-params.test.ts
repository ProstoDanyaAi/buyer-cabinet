import { describe, expect, it } from "vitest"
import { DEFAULT_SCENARIO_ID } from "@/lib/data/demo-scenarios"
import {
  parseScenarioId,
  resolveScenarioFromSearchParams,
} from "@/lib/request/scenario-params"

describe("parseScenarioId", () => {
  it("falls back to default for unknown ids", () => {
    expect(parseScenarioId(undefined)).toBe(DEFAULT_SCENARIO_ID)
    expect(parseScenarioId("unknown")).toBe(DEFAULT_SCENARIO_ID)
  })

  it("returns known scenario id", () => {
    expect(parseScenarioId("paid")).toBe("paid")
  })
})

describe("resolveScenarioFromSearchParams", () => {
  it("resolves scenario from query string", () => {
    const scenario = resolveScenarioFromSearchParams({
      scenario: "awaiting_payment",
    })
    expect(scenario.id).toBe("awaiting_payment")
  })
})