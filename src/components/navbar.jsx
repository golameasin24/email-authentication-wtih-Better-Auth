"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { NavMenu } from "@/components/nav-menu";
import { NavigationSheet } from "@/components/navigation-sheet";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";

const Navbar = () => {
  const { data } = useSession();

  console.log("session data in Navbar:", data);

  const user = data?.user;
  return (
    <nav className="fixed inset-x-4 top-6 mx-auto h-16 max-w-(--breakpoint-xl) rounded-full border bg-background">
      <div className="mx-auto flex h-full items-center justify-between px-4">
        <Logo />

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">
          {/* <Link
            href="/auth/signin"
            className="hidden rounded-full sm:inline-flex"
            variant="outline"
          >
            Sign In
          </Link> */}
          {/* <Link href="/auth/signup" className="rounded-full">
            Sign Up
          </Link> */}
          {user ? (
            <div className="flex items-center gap-1">
              <div className="ml-4 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800">
                <p> Welcome, {user.name || user.email}</p>
              </div>

              <button
                className="ml-4 cursor-pointer rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800"
                onClick={() => signOut()}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div>
              <Link
                href={"/auth/signup"}
                className="ml-4 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800"
              >
                Sign Up
              </Link>
              <Link
                href={"/auth/signin"}
                className="ml-4 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800"
              >
                Sign In
              </Link>
            </div>
          )}
          {/* Mobile Menu */}
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
