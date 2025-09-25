
import Link from 'next/link'
import React, { ReactNode } from 'react'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className='h-16 flex items-center px-4 gap-10'>
        <Link href="/" className='text-2xl font-semibold'>Picture Gallery</Link>
        <div className='flex  gap-10 items-centerh-full'>
          <Link className='font-medium' href="/">Home</Link>
          <Link className='font-medium' href="/pictures">Pictures</Link>
        </div>
      </nav>
      <main>{children}</main>
    </>
  )
}
