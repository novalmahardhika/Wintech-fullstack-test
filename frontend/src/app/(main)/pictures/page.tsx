'use client'

import { useImage } from '@/hooks/use-image'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function PicturePage() {
  const router = useRouter()
  const { data } = useImage()
  const items = data?.data.images || []
  return (
    <div className='max-w-6xl mx-auto grid gap-4'>
      <h1 className='text-2xl font-semibold text-center'>Picture Galery</h1>
      <div className='grid grid-cols-4 gap-4'>{
        items.map((item) => (
          <div key={item.id} className='rounded relative h-64' onClick={() => router.push(item.url)}>
            <Image src={item.url} alt={item.name} sizes='100%' fill className='h-full w-full z-0' />
            <div className='duration-300 text-white gap-2 group hover:bg-black/50 z-50 absolute w-full h-full cursor-pointer flex flex-col text-center justify-center items-center'>
              <h1 className='opacity-0 font-medium group-hover:opacity-100'>{item.name}</h1>
              <p className='opacity-0  group-hover:opacity-100'>{item.url}</p>
            </div>
          </div>
        ))}</div>
    </div>
  )
}
