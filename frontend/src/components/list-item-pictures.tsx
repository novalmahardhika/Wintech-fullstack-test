import { Picture } from "@/types/picture-type"
import Image from "next/image"
import { useRouter } from "next/navigation"

type ListItemPicturesProps = {
    items: Picture[]
}

export function ListItemPictures({ items }: ListItemPicturesProps) {
    const router = useRouter()
    return (
        <div className='grid grid-cols-4 gap-4'>{
            items.map((item) => (
                <div key={item.id} className='rounded relative h-64' onClick={() => router.push(item.url)}>
                    <Image src={item.url} alt={item.name} sizes='100%' fill className='h-full w-full z-0' priority />
                    <div className='duration-300 text-white gap-2 group hover:bg-black/50 z-50 absolute w-full h-full cursor-pointer flex flex-col text-center justify-center items-center'>
                        <h1 className='opacity-0 font-medium group-hover:opacity-100'>{item.name}</h1>
                        <p className='opacity-0  group-hover:opacity-100'>{item.url}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}