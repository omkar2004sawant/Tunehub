import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SignedIn } from "@clerk/clerk-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HomeIcon, Library, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import PlaylistSkeleton from "@/components/skeletons/PlaylistSkeleton";
import { useMusicStore } from "@/stores/useMusicStore";
import { useEffect } from "react";


export function LeftSidebar() {


    const { albums, fetchAlbums, isLoading } = useMusicStore()


    useEffect(() => {
        fetchAlbums()
    }, [fetchAlbums])







    return (
        <div className="h-full flex flex-col gap-2">

            {/* nav menu */}
            <div className="rounded-xl border border-zinc-700/80 bg-[#27272A]/90 p-4 shadow-[0_12px_26px_-18px_rgba(0,0,0,0.78)] backdrop-blur-sm">
                <div className="space-y-2">
                    <Link to={'/'} className={cn(buttonVariants({
                        variant: 'ghost',
                        className: 'w-full justify-start text-zinc-200 hover:bg-[#303037]'
                    }))}>
                        <HomeIcon className="mr-2 size-5" />
                        <span className="hidden md:inline">Home</span>
                    </Link>

                    <SignedIn>
                        <Link to={'/chat'} className={cn(buttonVariants({
                            variant: 'ghost',
                            className: 'w-full justify-start text-zinc-200 hover:bg-[#303037]'
                        }))}>
                            <MessageCircle className="mr-2 size-5" />
                            <span className="hidden md:inline">Messages</span>
                        </Link>

                    </SignedIn>

                </div>
            </div>

            {/* library section */}

            <div className="flex-1 rounded-xl border border-zinc-700/80 bg-[#27272A]/90 p-4 shadow-[0_12px_26px_-18px_rgba(0,0,0,0.78)] backdrop-blur-sm">
                <div className='flex items-center justify-between mb-4'>
                    <div className='flex items-center text-white px-2'>
                        <Library className='size-5 mr-2' />
                        <span className='hidden md:inline'>Playlists</span>
                    </div>
                </div>


                <ScrollArea className='h-[calc(100vh-300px)]'>
                    <div className='space-y-2'>
                        {isLoading ? (
                            <PlaylistSkeleton />
                        ) : (
                            albums.map((album) => (
                                <Link
                                    to={`/albums/${album._id}`}
                                    key={album._id}
                                    className='p-2 hover:bg-[#303037] rounded-md flex items-center gap-3 group cursor-pointer transition-colors'
                                >
                                    <img
                                        src={album.imageUrl}
                                        alt='Playlist img'
                                        className='size-12 rounded-md flex-shrink-0 object-cover'
                                    />

                                    <div className='flex-1 min-w-0 hidden md:block'>
                                        <p className='font-medium truncate text-zinc-100'>{album.title}</p>
                                        <p className='text-sm text-zinc-400 truncate'>Album • {album.artist}</p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </ScrollArea>

            </div>
        </div>)
}