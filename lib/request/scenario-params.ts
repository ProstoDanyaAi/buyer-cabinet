import {
  DEFAULT_SCENARIO_ID,
  getScenarioById,
  getDefaultScenario,
} from "@/lib/data/demo-scenarios"
import type { DemoScenarioId } from "@/lib/domain/types"

export function parseScenarioId(value: string | null | undefined): DemoScenarioId {
  if (!value) {
    return DEFAULT_SCENARIO_ID
  }
  const scenario = getScenarioById(value)
  if (!scenario) {
    return DEFAULT_SCENARIO_ID
  }
  return scenario.id
}

export function resolveScenarioFromSearchParams(
  params: Record<string, string | string[] | undefined> | undefined,
) {
  const raw = params?.scenario
  const value = Array.isArray(raw) ? raw[0] : raw
  const id = parseScenarioId(value)
  return getScenarioById(id) ?? getDefaultScenario()
}