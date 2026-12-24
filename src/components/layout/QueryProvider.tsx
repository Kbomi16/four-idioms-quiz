'use client'

import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            gcTime: 0,
            staleTime: 0,
            retry: 0, // 요청 실패 시 자동 재시도 안 함
            refetchOnWindowFocus: false, // 사용자가 브라우저 탭을 다시 볼 때 자동 패치 비활성화
            refetchOnReconnect: true, // 네트워크가 끊겼다가 복구되면 자동 패치
            refetchOnMount: false, // 마운트될 때마다 자동 요청 X
          },
          mutations: {
            retry: 0, // mutation(POST, PUT, DELETE) 실패 시 자동 재시도 안 함
          },
        },
      }),
  )

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
export default QueryProvider
