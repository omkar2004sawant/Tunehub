import FeaturedGridSkeleton from "@/components/skeletons/FeaturedGridSkeleton";
import { useMusicStore } from "@/stores/useMusicStore";
import PlayButton from "./PLayButton";



export function FeaturedSection() {

    const { isLoading, featuredSongs, error } = useMusicStore()


    if (isLoading) return <FeaturedGridSkeleton />

    if (error) return <p className="text-red-500 mb-4 text-lg"> {error}</p>

    return (<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
        {featuredSongs.map((song) => (
            <div
                key={song._id}
                className='flex items-center bg-violet-500/10 rounded-xl overflow-hidden border border-violet-500/20
         hover:bg-violet-500/15 transition-all group cursor-pointer relative shadow-[0_18px_40px_-28px_rgba(124,58,237,0.85)]'
            >
                <img
                    src={song.imageUrl}
                    alt={song.title}
                    className='w-16 sm:w-20 h-16 sm:h-20 object-cover flex-shrink-0'
                />
                <div className='flex-1 p-4'>
                    <p className='font-medium truncate text-violet-50'>{song.title}</p>
                    <p className='text-sm text-violet-200/65 truncate'>{song.artist}</p>
                </div>
                <PlayButton song={song} />

            </div>
        ))}
    </div>);
}