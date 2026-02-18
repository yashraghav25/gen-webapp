import { getDocSection, getDocSections } from '@/lib/docs';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import rehypeHighlight from 'rehype-highlight';

// Add styling for code syntax highlighting
import 'highlight.js/styles/github-dark.css';

export async function generateStaticParams() {
  const sections = getDocSections();
  return sections.map((section) => ({
    slug: section.id,
  }));
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = getDocSection(slug);

  if (!section) {
    notFound();
  }

  return (
    <article className="prose prose-neutral max-w-none prose-headings:font-bold prose-h1:text-4xl prose-h2:text-3xl prose-p:text-lg prose-a:text-blue-600 hover:prose-a:text-blue-500">
      <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
        {section.content}
      </ReactMarkdown>
    </article>
  );
}
