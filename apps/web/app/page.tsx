import { Button } from '@workspace/ui/components/button';
import Link from 'next/link';

export default function Page() {
  return (
    <div className='flex items-center justify-center min-h-svh'>
      <div className='flex flex-col items-center justify-center gap-4 bg-black/10 p-10 rounded-lg'>
        <h1 className='text-2xl font-bold'>
          Joni's React Next.js 15 Testing
        </h1>
        <address className='text-sm text-white'>
          Vantaa, Finland
        </address>
        <p className='text-sm text-white'>
          Open daily from 9am to 5pm
        </p>
        <div className='flex flex-row items-center justify-center gap-4'>
          <Link href='/about'>
            <Button size='sm'>About</Button>
          </Link>
          <Link href='tel:+358401234567'>
            <Button size='sm'>Call</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
