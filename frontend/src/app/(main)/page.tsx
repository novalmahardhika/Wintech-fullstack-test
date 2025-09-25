'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function HomePage() {
  const router = useRouter()
  return (
    <section className='h-screen flex justify-center items-center -mt-30'>
      <div className='max-w-2xl  mx-auto grid gap-6 text-center'>
        <h1 className='text-5xl font-semibold'>Welcome to Picture Gallery</h1>
        <p className='text-xl text-muted-foreground'>Discover and explore beautiful images from arround the world. Browse our curated collection of stunning photograph</p>
        <div className='flex justify-center gap-4'>
          <Button onClick={() => router.push('/pictures')}>View Gallery</Button>
          <Button variant={'outline'}>Learn More</Button>
        </div>
      </div>
    </section>
  )
}
