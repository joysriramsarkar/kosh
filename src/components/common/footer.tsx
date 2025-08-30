import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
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
            <p className="text-base font-bold text-foreground">তথ্য গোলক</p>
          </div>
          <div className="flex space-x-6 text-sm text-muted-foreground mb-4 md:mb-0">
            <Link href="#" className="hover:text-primary">গোপনীয়তা নীতি</Link>
            <Link href="#" className="hover:text-primary">ব্যবহারের শর্তাবলী</Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} তথ্য গোলক। সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </div>
    </footer>
  );
}
