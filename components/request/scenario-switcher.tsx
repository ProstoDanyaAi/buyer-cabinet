"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DEMO_SCENARIOS } from "@/lib/data/demo-scenarios"
import type { DemoScenarioId } from "@/lib/domain/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

type ScenarioSwitcherProps = {
  currentId: DemoScenarioId
}

export function ScenarioSwitcher({ currentId }: ScenarioSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium text-muted-foreground">
        Демонстрация состояний (для проверки)
      </p>
      <Select
        value={currentId}
        onValueChange={(value) => {
          if (!value) {
            return
          }
          const params = new URLSearchParams(searchParams.toString())
          params.set("scenario", value)
          router.replace(`${pathname}?${params.toString()}`, { scroll: false })
        }}
      >
        <SelectTrigger className="w-full max-w-xl">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Сценарии прототипа</SelectLabel>
            {DEMO_SCENARIOS.map((scenario) => (
              <SelectItem key={scenario.id} value={scenario.id}>
                {scenario.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}