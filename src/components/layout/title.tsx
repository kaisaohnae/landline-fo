import Head from 'next/head';

export default function Title({title}: { title?: string }) {
  const pageTitle = title ? `${title} | landline` : 'landline';
  return (
    <Head>
      <title>{pageTitle}</title>
    </Head>
  );
}
