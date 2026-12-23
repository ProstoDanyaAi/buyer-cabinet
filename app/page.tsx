import { RequestPage } from "@/app/request-page"
import { Suspense } from "react"

export default function Page() {
  return (
    <Suspense fallback={null}>
      <RequestPage />
    </Suspense>
  )
}