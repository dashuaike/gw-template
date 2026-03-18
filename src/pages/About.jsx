import SEO from '../components/SEO'

export const meta = { navLabel: '关于我们', navOrder: 1 }

export default function About() {
  return (
    <>
      <SEO
        title="关于我们 - React Vite SSG 多页网站"
        description="了解我们的团队和使命，我们专注于使用现代前端技术构建高质量的 Web 应用。"
        keywords="关于我们, 团队介绍, 前端开发, React开发团队"
        ogTitle="关于我们 - 了解我们的团队"
        canonicalUrl="https://example.com/about"
      />
      <section className="page-header">
        <div className="container">
          <h1>关于我们</h1>
          <p>专注于现代 Web 技术，打造极致用户体验</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-block">
            <h2>我们的使命</h2>
            <p>
              我们致力于利用最新的前端技术栈，为用户提供快速、可访问且搜索引擎友好的
              Web 体验。通过 SSG 技术，我们确保每个页面在构建时就已经完成渲染，
              让用户无需等待 JavaScript 执行即可看到完整内容。
            </p>
          </div>

          <div className="content-block">
            <h2>技术栈</h2>
            <ul className="tech-list">
              <li><strong>React 18</strong> — 声明式 UI 框架，支持并发渲染</li>
              <li><strong>Vite 5</strong> — 下一代构建工具，极速 HMR</li>
              <li><strong>React Router v6</strong> — 声明式路由管理</li>
              <li><strong>react-helmet-async</strong> — 服务端安全的 Head 管理</li>
              <li><strong>@vitejs/plugin-legacy</strong> — 自动代码降级和 polyfill 注入</li>
            </ul>
          </div>

          <div className="content-block">
            <h2>SSG 工作原理</h2>
            <p>
              在构建阶段，我们先编译客户端和服务端两套产物。服务端产物使用
              React 的 renderToString 将每个路由渲染为 HTML 字符串，
              同时通过 react-helmet-async 提取各页面的 meta 信息。
              最终生成的静态 HTML 文件包含完整内容和正确的 SEO 标签，
              客户端 JavaScript 仅负责 hydration 以恢复交互能力。
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
