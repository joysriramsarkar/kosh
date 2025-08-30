"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Search, LogIn, Menu, BookOpen, Sparkles } from 'lucide-react';
import { UserNav } from '@/components/user-nav';
import { useAuth } from '@/hooks/use-auth';

export function Header() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20" />
              <path d="M2 12h20" />
            </svg>
            <span className="hidden font-bold sm:inline-block">কোষ</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              হোম
            </Link>
            <Link
              href="/#categories"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              বিষয়সমূহ
            </Link>
            <Link
              href="/summarize"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              সারাংশ
            </Link>
          </nav>
        </div>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Toggle Navigation"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-primary"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20" />
                <path d="M2 12h20" />
              </svg>
              <span className="font-bold">কোষ</span>
            </Link>
            <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="flex items-center gap-2 text-lg font-medium">
                  <BookOpen className="h-5 w-5" /> হোম
                </Link>
                <Link href="/#categories" className="flex items-center gap-2 text-lg font-medium">
                  <Menu className="h-5 w-5" /> বিষয়সমূহ
                </Link>
                <Link href="/summarize" className="flex items-center gap-2 text-lg font-medium">
                  <Sparkles className="h-5 w-5" /> সারাংশ
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="অনুসন্ধান করুন..."
                className="w-full bg-background md:w-64 pl-9"
              />
            </div>
          </div>
          <nav className="flex items-center">
            {user ? (
              <UserNav />
            ) : (
              <Link href="/login">
                <Button variant="ghost" className="relative">
                  <LogIn className="h-5 w-5 mr-2" />
                  লগইন
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
