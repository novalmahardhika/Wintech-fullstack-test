'use client'

import React from 'react'
import { usePicture } from '@/hooks/use-picture'
import { ListItemPictures } from '@/components/list-item-pictures'
import { PaginationWithLinks } from '@/components/pagination-with-link'
import { useSearchParams } from 'next/navigation'
import { CircleX, LoaderCircle } from 'lucide-react'


export default function PicturePage() {
  const searchParams = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1')
  const pageSize = parseInt(searchParams.get('pageSize') || '8')
  const { data: response, isLoading, isError } = usePicture({ page, limit: pageSize })


  if (isLoading) {
    return (
      <div className='max-w-6xl mx-auto grid gap-4 my-10'>
        <h1 className='text-2xl font-semibold text-center'>Picture Galery</h1>
        <section className='flex justify-center items-center items-center py-20 gap-2'>
          <LoaderCircle className='animate-spin' />
          <p className='font-medium'>Loading...</p>
        </section>
        <PaginationWithLinks
          page={page}
          pageSize={pageSize}
          totalCount={0}
          navigationMode='router'
        />
      </div>
    )
  }

  if (isError) {
    return (
      <div className='max-w-6xl mx-auto grid gap-4 my-10'>
        <h1 className='text-2xl font-semibold text-center'>Picture Galery</h1>
        <section className='flex justify-center items-center items-center py-20 gap-2 bg-red-100 text-red-500'>
          <CircleX />
          <p className='font-medium'>Something went wrong...</p>
        </section>
        <PaginationWithLinks
          page={page}
          pageSize={pageSize}
          totalCount={0}
          navigationMode='router'
        />
      </div>
    )
  }

  if (!response || !response.data.data.length || response.data.data.length === 0) {
    return (
      <div className='max-w-6xl mx-auto grid gap-4 my-10'>
        <h1 className='text-2xl font-semibold text-center'>Picture Galery</h1>
        <section className='flex justify-center items-center items-center py-20 gap-2 bg-red-100 text-red-500'>
          <CircleX />
          <p className='font-medium'>Data is empty.</p>
        </section>
        <PaginationWithLinks
          page={page}
          pageSize={pageSize}
          totalCount={0}
          navigationMode='router'
        />
      </div>
    )
  }

  const data = response.data

  return (
    <div className='max-w-6xl mx-auto grid gap-4 my-10'>
      <h1 className='text-2xl font-semibold text-center'>Picture Galery</h1>
      <ListItemPictures items={data.data || []} />
      <PaginationWithLinks
        page={page}
        pageSize={pageSize}
        totalCount={data.total || 0}
        navigationMode='router'
      />
    </div>
  )
}
