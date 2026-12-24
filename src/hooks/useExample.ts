'use client'

import { LoginRequest } from '@/services/test/test.type'
import { reqPostLogin } from '@/services/test/test.api'
import { useMutation } from '@tanstack/react-query'

type UseExampleOptions = {
  onSuccess?: () => void
}

/**
 * TanStack Query `useMutation` + `postLogin` 조합 예시.
 * 컴포넌트에서: `const { mutate, isPending } = useExample()`
 */
export const useExample = (options?: UseExampleOptions) => {
  return useMutation({
    mutationFn: (body: LoginRequest) => reqPostLogin(body),
    onSuccess: options?.onSuccess,
  })
}
