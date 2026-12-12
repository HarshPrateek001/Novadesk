import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { createServer } from 'vite'
import { load } from 'cheerio'
import { caseStudies } from '../src/data/caseStudiesData.js'

// Render the same components that visitors see, including their SEO metadata.
export async function prerenderCaseStudies() {
  const dist = resolve('dist')
  const shell = await readFile(resolve(dist, 'index.html'), 'utf8')
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
  })
  try {
    const { default: Listing } = await server.ssrLoadModule('/src/pages/CaseStudies.jsx')
    const { default: Detail } = await server.ssrLoadModule('/src/pages/CaseStudyDetail.jsx')
    await mkdir(resolve(dist, 'case-studies'), { recursive: true })
    for (const project of [null, ...caseStudies]) {
      const path = project ? '/case-studies/' + project.slug : '/case-studies'
      const route = createElement(Route, {
        path: project ? '/case-studies/:slug' : path,
        element: createElement(project ? Detail : Listing),
      })
      const markup = renderToString(createElement(MemoryRouter, { initialEntries: [path] }, createElement(Routes, null, route)))
      const fragment = load(markup, {}, false)
      const page = load(shell)
      page('head [data-initial-seo]').remove()
      const metadata = fragment('title, meta, link, script[type="application/ld+json"]')
      for (const tag of metadata.toArray()) {
        fragment(tag).attr('data-initial-seo', '')
        page('head').append(fragment.html(tag))
        fragment(tag).remove()
      }
      page('#root').html(fragment.html())
      await writeFile(resolve(dist, path.slice(1) + '.html'), page.html())
    }
    const agentGuide = await readFile(resolve('public/llms.txt'), 'utf8')
    const projectLinks = caseStudies.map(project => {
      const name = project.heroTitle || project.title.split(' — ')[0]
      return `- [${name}](https://www.novadesk.site/case-studies/${project.slug}): ${project.seo.description}`
    })
    await writeFile(resolve(dist, 'llms.txt'), [agentGuide.trimEnd(), '', '## Published case studies', '', ...projectLinks, ''].join('\n'))
  } finally {
    await server.close()
  }
}
