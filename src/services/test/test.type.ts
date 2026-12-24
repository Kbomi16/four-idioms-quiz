export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  accessToken: string
  refreshToken?: string
}

export type GetAuthRes = {
  id: string
  name: string
  email: string
}
