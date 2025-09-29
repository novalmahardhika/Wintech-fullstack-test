
"use client"

import { useMemo, useCallback } from "react"
import { PicturePaginate } from "@/types/picture-type"
import { useQueryParams } from "./use-query-params"


export function usePagination(paginate: PicturePaginate) {
  const { total, limit, offset } = paginate
  const { setQueryParam, getQueryParam } = useQueryParams<{ page: number }>()

  // current page: check query param first, fallback to offset calculation
  const currentPage = useMemo(() => {
    const fromQuery = getQueryParam("page")
    if (fromQuery) return Number(fromQuery)
    return Math.floor(offset / limit) + 1
  }, [offset, limit, getQueryParam])

  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit])

  const prevPage = currentPage > 1 ? currentPage - 1 : null
  const nextPage = currentPage < totalPages ? currentPage + 1 : null

  const goToPage = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages) return
      setQueryParam("page", page) 
    },
    [setQueryParam, totalPages]
  )

  return {
    currentPage,
    totalPages,
    prevPage,
    nextPage,
    goToPage,
  }
}



// "use client"

// import { useMemo, useCallback } from "react"
// import { PicturePaginate } from "@/types/picture-type"
// import { useQueryParams } from "./use-query-params"

// export function usePagination(paginate: PicturePaginate) {
//   const { total, limit, offset } = paginate
//   const { setQueryParam, getQueryParam } = useQueryParams<{
//     page: number
//     offset: number
//   }>()

//   // current page: check query param first, fallback to offset calculation
//   const currentPage = useMemo(() => {
//     const fromQuery = getQueryParam("page")
//     if (fromQuery) return Number(fromQuery)
//     return Math.floor(offset / limit) + 1
//   }, [offset, limit, getQueryParam])

//   const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit])

//   const prevPage = currentPage > 1 ? currentPage - 1 : null
//   const nextPage = currentPage < totalPages ? currentPage + 1 : null

//   const goToPage = useCallback(
//     (page: number) => {
//       if (page < 1 || page > totalPages) return

//       const newOffset = (page - 1) * limit

//       // ✅ update both page & offset in query params
//       setQueryParam("page", page)
//       setQueryParam("offset", newOffset)
//     },
//     [setQueryParam, totalPages, limit]
//   )

//   return {
//     currentPage,
//     totalPages,
//     prevPage,
//     nextPage,
//     goToPage,
//   }
// }
