import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] py-12">
       <div className="w-full max-w-md mx-auto">
         <div className="mb-4">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            হোমে ফিরে যান
          </Link>
        </div>
        <Card>
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">একটি অ্যাকাউন্ট তৈরি করুন</CardTitle>
            <CardDescription>
              শুরু করতে আপনার তথ্য লিখুন
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">নাম</Label>
              <Input id="name" placeholder="আপনার নাম" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">ইমেল</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">পাসওয়ার্ড</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              অ্যাকাউন্ট তৈরি করুন
            </Button>
          </CardContent>
          <div className="mt-4 text-center text-sm p-6 pt-0">
            ইতিমধ্যে একটি অ্যাকাউন্ট আছে?{' '}
            <Link href="/login" className="underline">
              লগইন করুন
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
