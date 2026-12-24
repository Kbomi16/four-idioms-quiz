import { api } from '@/libs/axios'
import type { GetAuthRes, LoginRequest, LoginResponse } from './test.type'

// ! [POST] 로그인
export const reqPostLogin = async (body: LoginRequest) => {
  const response = await api.post<LoginResponse>('auth/login', body)
  return response.data
}

// ! [GET] 로그인한 사용자 정보 조회
export const reqGetAuth = async () => {
  const response = await api.get<GetAuthRes>('/auth')
  return response.data
}
