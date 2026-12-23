"use client"

import { RequestCabinet } from "@/components/request/request-cabinet"
import {
  getDefaultScenario,
  getScenarioById,
} from "@/lib/data/demo-scenarios"
import { parseScenarioId } from "@/lib/request/scenario-params"
import { useSearchParams } from "next/navigation"

export function RequestPage() {
  const searchParams = useSearchParams()
  const id = parseScenarioId(searchParams.get("scenario"))
  const scenario = getScenarioById(id) ?? getDefaultScenario()

  return <RequestCabinet scenario={scenario} />
}