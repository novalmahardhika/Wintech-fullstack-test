export type PaginateResponse<T> = {
    limit: number
    offset: number
    total: number
    nextPage: number | null
    prevPage: number | null
    data: T
}