import { UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export function Header() {
    return (
        <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3 mb-8'>
                <Link to='/' className='rounded-lg'>
                    <img src='/tune.svg' className='size-16 text-black' />
                </Link>
                <div>
                    <h1 className='text-3xl font-bold text-violet-50'>Music Manager</h1>
                    <p className='text-violet-200/70 mt-1'>Manage your music catalog</p>
                </div>
            </div>
            <UserButton />
        </div>
    );
};
