import { Button } from "@repo/ui/components/button"
import { useQuery } from "@tanstack/react-query"
import { createFileRoute } from "@tanstack/react-router"

const HomePage = () => {
  // Example IPC round-trip: main -> preload (`window.api`) -> renderer, cached
  // through TanStack Query.
  const { data: version } = useQuery({
    queryFn: () => window.api.getAppVersion(),
    queryKey: ["app-version"]
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-500">Welcome</h1>
        <p className="mt-2 text-lg text-gray-600">
          Welcome to your Electron application.
        </p>
        {version ? (
          <p className="mt-1 text-sm text-gray-500">Version {version}</p>
        ) : null}

        <Button>Click me</Button>
      </div>
    </div>
  )
}

export const Route = createFileRoute("/")({
  component: HomePage
})
