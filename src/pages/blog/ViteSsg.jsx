import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import LikeButton from '../../components/LikeButton'

export default function ViteSsg() {
  return (
    <>
      <SEO
        title="使用 Vite SSG 构建高性能静态网站 - 技术博客"
        description="详解如何利用 Vite 和 React 实现静态站点生成，提升首屏加载速度和 SEO 表现。"
        keywords="Vite SSG, 静态站点生成, React SSG, Vite构建优化"
        canonicalUrl="https://example.com/blog/vite-ssg"
      />
      <article className="article">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/blog">博客</Link>
            <span>/</span>
            <span>Vite SSG</span>
          </nav>

          <header className="article-header">
            <span className="blog-tag">SSG</span>
            <h1>使用 Vite SSG 构建高性能静态网站</h1>
            <div className="article-meta">
              <time dateTime="2026-03-15">2026-03-15</time>
              <LikeButton slug="vite-ssg" />
            </div>
          </header>

          <section className="article-body">
            <h2>什么是 SSG？</h2>
            <p>
              SSG（Static Site Generation）是一种在构建阶段将页面预渲染为静态 HTML 的技术。
              与传统的客户端渲染（CSR）不同，SSG 生成的页面不需要在浏览器中执行 JavaScript
              就能展示完整内容，这意味着更快的首屏加载和更好的 SEO。
            </p>

            <h2>为什么选择 Vite？</h2>
            <p>
              Vite 基于原生 ES Module，开发阶段利用浏览器的模块化能力实现按需编译，
              启动速度极快。在构建阶段，Vite 使用 Rollup 进行高效的代码打包和 Tree Shaking，
              确保产物体积最小化。
            </p>

            <h2>SSG 构建流程</h2>
            <p>
              整个构建分为三个阶段：首先是客户端构建，产出浏览器端的 JS 和 CSS；
              然后是服务端构建，将 React 组件编译为可在 Node.js 中运行的模块；
              最后是预渲染阶段，遍历所有路由，调用 renderToString 生成静态 HTML。
            </p>

            <h2>性能对比</h2>
            <p>
              以本站为例，SSG 构建后首页的 HTML 大小仅约 2KB（gzip 后），
              而完整的 JavaScript bundle 约 62KB（gzip 后）。用户在 JS 加载完成前
              就已经能看到完整的页面内容，FCP（First Contentful Paint）显著优化。
            </p>
          </section>

          <footer className="article-footer">
            <Link to="/blog" className="btn btn-outline">
              &larr; 返回博客列表
            </Link>
          </footer>
        </div>
      </article>
    </>
  )
}
