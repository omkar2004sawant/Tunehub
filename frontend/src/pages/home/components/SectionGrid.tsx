import { Song } from "@/types";
import { Button } from "@/components/ui/button";
import SectionGridSkeleton from "./SectionGridSkeleton";
import PlayButton from "./PLayButton";
type SectionGridProps = {
    title: string;
    songs: Song[];
    isLoading: boolean;
};
const SectionGrid = ({ songs, title, isLoading }: SectionGridProps) => {
    if (isLoading) return <SectionGridSkeleton />;

    return (
        <div className='mb-8'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl sm:text-2xl font-bold'>{title}</h2>
                <Button variant='link' className='text-sm text-violet-200/70 hover:text-violet-50'>
                    Show all
                </Button>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                {songs.map((song) => (
                    <div
                        key={song._id}
                        className='bg-violet-500/10 p-4 rounded-xl border border-violet-500/20 hover:bg-violet-500/15 transition-all group cursor-pointer shadow-[0_18px_40px_-30px_rgba(124,58,237,0.85)]'
                    >
                        <div className='relative mb-4'>
                            <div className='aspect-square rounded-md shadow-lg overflow-hidden'>
                                <img
                                    src={song.imageUrl}
                                    alt={song.title}
                                    className='w-full h-full object-cover transition-transform duration-300 
									group-hover:scale-105'
                                />
                            </div>
                            <PlayButton song={song} />
                        </div>
                        <h3 className='font-medium mb-2 truncate text-violet-50'>{song.title}</h3>
                        <p className='text-sm text-violet-200/65 truncate'>{song.artist}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default SectionGrid;
