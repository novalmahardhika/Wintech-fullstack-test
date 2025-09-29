'use client'

import { fetcher } from "@/lib/api"
import { ApplicationError } from "@/lib/error"
import { ResponseAPI } from "@/types/api-type"
import {  PicturePaginate} from "@/types/picture-type"
import { useQuery, UseQueryOptions, UseQueryResult } from "@tanstack/react-query"

type Options  = Omit<
    UseQueryOptions<ResponseAPI<PicturePaginate>, ApplicationError>,
    "queryKey" | "queryFn"
  >

  type PictureParams = {
    page?: number
    limit?: number
  }

export function usePicture(params?:PictureParams,options?: Options):UseQueryResult<ResponseAPI<PicturePaginate>, ApplicationError> {
  const query = new URLSearchParams()
  const limit = params?.limit
  const page = params?.page

  if (limit) {
    query.set('limit', String(limit))
  }

  if (limit && page) {
    const offset = (page-1) * limit
    query.set('offset', String(offset))
  }

  const url = `/pictures?${query.toString()}`
  
  return useQuery<ResponseAPI<PicturePaginate>, ApplicationError>({
    queryKey: ['/images', params],
    queryFn: async () => await fetcher<PicturePaginate>(url),
    ...options
  })
}