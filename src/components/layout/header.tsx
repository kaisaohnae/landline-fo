import Link from 'next/link';
import Image from 'next/image';
import Menu from '@/components/layout/menu';

export default function Header() {

  return (
    <header id="header">
      <h1>
        <Link href="/" title='랜드라인'>
          <Image src="/img/common/logo.png" height={100} width={140} alt="랜드라인" unoptimized />
        </Link>
      </h1>
      <Menu/>
    </header>
  );
}
