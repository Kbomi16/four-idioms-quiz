// @/lib/api-handler.ts
import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { serverApi } from './axios'

const unwrapData = (payload: any) => payload?.data ?? payload

const refreshAccessToken = async (refreshToken: string) => {
  const res = await serverApi.post('/auth/refresh', { refreshToken })
  return res.data.data
}

export const baseHandler = async (
  req: NextRequest,
  method: 'get' | 'post' | 'put' | 'delete',
  url: string,
) => {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get('accessToken')?.value
  const refreshToken = cookieStore.get('refreshToken')?.value

  const { searchParams } = new URL(req.url)
  const query = Object.fromEntries(searchParams)

  let body = null
  const forwardHeaders: Record<string, string> = {}

  if (method !== 'get' && method !== 'delete') {
    const contentType = req.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      body = await req.formData()
    } else if (contentType.includes('application/json')) {
      body = await req.json()
    } else {
      body = await req.text()
      if (contentType) forwardHeaders['Content-Type'] = contentType
    }
  }

  try {
    const res = await serverApi({
      method,
      url,
      params: query,
      data: body,
      headers: {
        ...(accessToken ? { Authorization: accessToken } : {}),
        ...forwardHeaders,
      },
    })
    return NextResponse.json(unwrapData(res.data))
  } catch (error: any) {
    if (error.response?.status === 401 && refreshToken) {
      try {
        const { accessToken: newAccess, refreshToken: newRefresh } =
          await refreshAccessToken(refreshToken)
        const retryRes = await serverApi({
          method,
          url,
          params: query,
          data: body,
          headers: {
            ...(newAccess ? { Authorization: newAccess } : {}),
            ...forwardHeaders,
          },
        })

        const response = NextResponse.json(unwrapData(retryRes.data))
        const cookieOptions = { httpOnly: true, path: '/' }
        response.cookies.set('accessToken', newAccess, cookieOptions)
        response.cookies.set('refreshToken', newRefresh, cookieOptions)
        return response
      } catch (refreshError) {
        const response = NextResponse.json(
          { message: 'Unauthorized' },
          { status: 401 },
        )
        response.cookies.delete('accessToken')
        response.cookies.delete('refreshToken')
        return response
      }
    }
    return NextResponse.json(
      { message: error?.response?.data?.message || 'Internal Server Error' },
      { status: error?.response?.status || 500 },
    )
  }
}
