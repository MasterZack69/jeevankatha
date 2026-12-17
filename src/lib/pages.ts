const routes = import.meta.glob<{ title?: string }>([
  '../pages/**/*.astro',
  '!../pages/{404,500}.astro',
  '!../pages/blog/**',
], { eager: true })

function pageTitle(path: string) {
  const slug = path.split('/').at(-1)
  if (!slug) return 'Home'
  return slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function getPages() {
  return Object.entries(routes)
    .filter(([file]) => !file.includes('[') && !file.includes('/_'))
    .map(([file, page]) => {
      const path = file.slice('../pages/'.length, -'.astro'.length).replace(/(^|\/)index$/, '')
      return {
        href: path ? `/${path}/` : '/',
        title: page.title ?? pageTitle(path),
      }
    })
    .sort((a, b) => a.href.localeCompare(b.href))
}
