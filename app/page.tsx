import { RequestCabinet } from "@/components/request/request-cabinet"
import { resolveScenarioFromSearchParams } from "@/lib/request/scenario-params"

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams
  const scenario = resolveScenarioFromSearchParams(params)

  return <RequestCabinet scenario={scenario} />
}