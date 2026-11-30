import { createRouter } from 'vue-router'
import { headFor } from './head'
import Home from '../views/Home/Home.vue'
// Not lazy: prerendered project pages need this CSS in the first paint.
import ProjectPage from '../views/ProjectPage/ProjectPage.vue'

// History is passed in so the same routes work in the browser and in the build-time prerender.
export default (history) => {
  const router = createRouter({
    history,
    routes: [
      {
        path: '/',
        name: 'home',
        component: Home
      },
      {
        path: '/projects/:slug',
        name: 'project',
        component: ProjectPage
      },
      { path: '/:pathMatch(.*)*', redirect: '/' }
    ],
    scrollBehavior: (to, from, savedPosition) =>
      savedPosition || (to.hash ? { el: to.hash } : { top: 0 })
  })
  // Keep the tab title right after client-side navigation; the prerender sets the rest of the head.
  if (typeof document !== 'undefined')
    router.afterEach((to) => (document.title = headFor(to.path).title))
  return router
}
