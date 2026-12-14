import { notFound } from 'next/navigation'
import { projectPath, projects } from '../../../src/content'
import Portfolio from '../../../src/portfolio'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = projects.find(entry => entry.slug === slug)
  return project ? { title: project.title, description: project.description } : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!projects.some(project => project.slug === slug)) notFound()
  return <Portfolio path={projectPath(slug)} />
}
