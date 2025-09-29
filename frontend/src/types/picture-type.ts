import { PaginateResponse } from "./paginate-types"

export type Picture = {
    id: string
    url: string
    name: string
}
 

export type PicturePaginate = PaginateResponse<Picture[]>