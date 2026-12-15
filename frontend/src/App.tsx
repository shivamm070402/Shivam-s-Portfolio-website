import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Desktop } from './components/desktop/Desktop'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Desktop />
    </QueryClientProvider>
  )
}

export default App
