'use client'

import { fetcher, ResponseAPI } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

type ImageDetail = {
  id: string
  url: string
  name: string
}

type Image = {
  images: ImageDetail[]
}

export function useImage() {
  return useQuery({
    queryKey: ['/images', 'list'],
    queryFn: async () => await fetcher<Image>('/images')
  })
}