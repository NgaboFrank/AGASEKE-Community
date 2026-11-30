import { Site } from '@/components/site'
import { programs } from '@/components/site-data'
import { notFound } from 'next/navigation'

const routes = new Set(['about', 'programs', 'impact', 'resources', 'gallery', 'get-involved', 'contact', 'strategic-plan', 'donate', 'admin', ...programs.map(p => `programs/${p.slug}`)])

export default async function PublicPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  if (!routes.has(slug.join('/'))) notFound()
  return <Site />
}
