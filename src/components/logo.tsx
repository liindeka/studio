import Link from 'next/link';
import { PenSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline text-foreground", className)}>
      <div className="p-1.5 bg-primary/20 text-primary rounded-lg">
        <PenSquare className="h-6 w-6" />
      </div>
      <span>ResumeCraft AI</span>
    </Link>
  );
};

export default Logo;
