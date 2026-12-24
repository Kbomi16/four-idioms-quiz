import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

export const serverApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_SERVER_URL,
})
