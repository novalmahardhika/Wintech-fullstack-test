export type Picture = {
    id: string;
    name: string;
    url: string;
}

export type PictureResponse = {
    images: Picture[];
}

export type PictureResponsePaginated = {
    total: number;
    offset: number;
    limit: number;
    nextPage: number | null
    prevPage: number | null
    data: Picture[];
}


