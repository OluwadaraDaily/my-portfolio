import { projects } from '../data/projects'

export const site = 'https://oluwadaradaily.com'

const home = {
  title: 'Oluwadara Oloye | Portfolio',
  description:
    'Oluwadara Oloye, software engineer based in Nigeria. Projects, code, and contact details.',
  image: '/og-image.png'
}

// Title, description and og:image for a path. Unknown paths get the home page's.
export function headFor(path) {
  // The router also matches /projects/<slug>/, so drop a trailing slash before comparing.
  const project = projects.find((p) => path.replace(/\/$/, '') === `/projects/${p.slug}`)
  if (!project) return home
  return {
    title: `${project.name} | Oluwadara Oloye`,
    description: project.tagline,
    image: project.image ? `/images/${project.image}` : home.image
  }
}
