"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient, useSession } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  return (
    <header className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-10">
      <div className="navbar-start">
        <Link href="/" className="font-display text-2xl font-bold tracking-tight">
          Together<span className="text-amber-600">We</span>
        </Link>
      </div>

      <nav className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/upcoming-events">Upcoming Events</Link></li>
        </ul>
      </nav>

      <div className="navbar-end gap-2">
        <ThemeToggle />
        {isPending ? (
          <span className="loading loading-spinner loading-sm" />
        ) : user ? (
          <>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
                title={user.name}
              >
                <div className="w-10 rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={user.image || "https://picsum.photos/seed/avatar/100/100"}
                    alt={user.name || "Profile"}
                  />
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow">
                <li className="menu-title">{user.name}</li>
                <li><Link href="/create-event">Create Event</Link></li>
                <li><Link href="/manage-events">Manage Events</Link></li>
                <li><Link href="/joined-events">Joined Events</Link></li>
              </ul>
            </div>
            <button type="button" className="btn bg-teal-700 hover:bg-teal-800 text-white border-none rounded-full" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link href="/login" className="btn bg-teal-700 hover:bg-teal-800 text-white border-none rounded-full">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
