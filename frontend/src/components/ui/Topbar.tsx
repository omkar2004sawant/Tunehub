
import { SignedOut, UserButton } from "@clerk/clerk-react";
import { LayoutDashboardIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SignInOAuthButtons from "./SignInOAuthButtons";
import { useAuthStore } from "@/stores/useAuthStore";
import { buttonVariants } from "./button";
import { cn } from "@/lib/utils";

export function Topbar() {

  const isAdmin = useAuthStore()


  return (<div
    className='flex items-center justify-between p-4 sticky top-0 z-20 border-b border-zinc-700/80 bg-[#18181B]/90 backdrop-blur-sm'
  >
    <div className='flex gap-2 items-center text-violet-50 font-semibold tracking-wide'>
      <img src="/tune.svg" className="size-12" alt="tune logo" />
      TuneHub

    </div>
    <div className='flex items-center gap-4'>
      {isAdmin && (
        <Link to={'/admin'} className={cn(buttonVariants({ variant: 'outline' }))}>
          <LayoutDashboardIcon className="size-4 mr-2" />
          Admin Dashboard
        </Link>
      )}



      <SignedOut>
        <SignInOAuthButtons />
      </SignedOut>

      <UserButton />

    </div>
  </div >)
}