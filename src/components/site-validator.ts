'use client';

import {useEffect} from 'react';
import {useRouter} from '@/components/hooks/use-custom-router';

type Props = {
  onReady: () => void;
};

export default function OrgValidator({onReady}: Props) {
  const router = useRouter();

  useEffect(() => {
    const refresh = async () => {
      try {
        onReady();
      } catch (error) {
        console.error('Error fetching data:', error);
        router.push({
          pathname: '/error',
          query: {cd: 'fetch-error'}
        });
      }
    };
    refresh().then();
    // mount once on page load / navigation entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
