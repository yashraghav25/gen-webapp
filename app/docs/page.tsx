import { getDocSections } from '@/lib/docs';
import DocsClient from '@/app/components/docs/DocsClient';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';

export default function DocsPage() {
  const sections = getDocSections();

  return (
    <main className="min-h-screen bg-neutral-50">
      <Header />
      <DocsClient sections={sections} />
      <Footer />
    </main>
  );
}
