import { cms } from '@/lib/cms'
import { ProductionsGrid } from '@/components/sections/productions-grid'

export async function Productions() {
  const entries = await cms.getEntries('productions')
  const projects = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((first, second) => first.data.order - second.data.order)
    .map((entry) => ({
      title: entry.data.title,
      org: entry.data.org,
      img: entry.data.img,
      backImg: entry.data.backImg,
      document: entry.data.document,
      layout: entry.data.layout,
      categories: entry.data.categories,
    }))

  return <ProductionsGrid projects={projects} />
}
