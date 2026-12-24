import { NextRequest } from 'next/server'
import { baseHandler } from '@/libs/apiHandler'

export async function POST(req: NextRequest) {
  return baseHandler(req, 'post', '/auth/login')
}
