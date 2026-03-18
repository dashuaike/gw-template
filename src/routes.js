/**
 * 约定式路由：自动递归扫描 src/pages/**\/*.jsx
 *
 * 文件名 → 路由路径映射规则：
 *   pages/Home.jsx              → /
 *   pages/About.jsx             → /about
 *   pages/blog/Index.jsx        → /blog
 *   pages/blog/ViteSsg.jsx      → /blog/vite-ssg
 *   pages/blog/ReactHydration.jsx → /blog/react-hydration
 *
 * PascalCase 文件名自动转为 kebab-case 路径。
 * 每个页面可导出 meta 对象控制导航和排序：
 *   export const meta = { navLabel: '显示名', navOrder: 0 }
 */

const pageModules = import.meta.glob('./pages/**/*.jsx', { eager: true })

const HOME_NAMES = ['home', 'index']

function toKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

function filePathToRoute(filePath) {
  const relative = filePath.replace(/^\.\/pages\//, '').replace(/\.jsx$/, '')
  const segments = relative.split('/').map(toKebab)

  const last = segments[segments.length - 1]
  if (HOME_NAMES.includes(last)) {
    segments.pop()
  }

  const path = '/' + segments.join('/')
  return path === '/' ? '/' : path
}

export const routeConfig = Object.entries(pageModules)
  .map(([filePath, module]) => ({
    path: filePathToRoute(filePath),
    component: module.default,
    meta: module.meta || {},
  }))
  .sort((a, b) => (a.meta.navOrder ?? 99) - (b.meta.navOrder ?? 99))

export const routes = routeConfig.map((r) => r.path)
