import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import LikeButton from '../../components/LikeButton'

export default function ReactHydration() {
  return (
    <>
      <SEO
        title="React 18 Hydration 机制深度解析 - 技术博客"
        description="深入了解 React 18 的 hydrateRoot API，选择性 Hydration 如何提升交互性能。"
        keywords="React 18, Hydration, hydrateRoot, 选择性水合, React SSR"
        canonicalUrl="https://example.com/blog/react-hydration"
      />
      <article className="article">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/blog">博客</Link>
            <span>/</span>
            <span>React Hydration</span>
          </nav>

          <header className="article-header">
            <span className="blog-tag">React</span>
            <h1>React 18 Hydration 机制深度解析</h1>
            <div className="article-meta">
              <time dateTime="2026-03-10">2026-03-10</time>
              <LikeButton slug="react-hydration" />
            </div>
          </header>

          <section className="article-body">
            <h2>Hydration 是什么？</h2>
            <p>
              当服务端或构建阶段已经生成了 HTML，浏览器下载后直接渲染，用户立即看到页面内容。
              但此时页面是"静态"的，没有事件监听。Hydration（水合）就是 React 将事件绑定
              和状态管理"附着"到已有 DOM 上的过程，让静态页面变成可交互的应用。
            </p>

            <h2>React 18 的改进：hydrateRoot</h2>
            <p>
              React 18 引入了 hydrateRoot 替代旧的 hydrate。新 API 支持 Concurrent 特性，
              可以在水合过程中让出主线程，避免长时间阻塞用户交互。配合 Suspense，
              还可以实现选择性 Hydration——优先水合用户正在交互的部分。
            </p>

            <h2>选择性 Hydration</h2>
            <p>
              在传统 Hydration 中，整个页面必须一次性完成水合。React 18 的选择性 Hydration
              允许将页面分成多个独立的 Suspense 边界，每个边界可以独立完成水合。
              如果用户点击了某个尚未水合的区域，React 会优先处理该区域。
            </p>

            <h2>SSG 场景下的 Hydration</h2>
            <p>
              在 SSG 项目中，HTML 已经在构建时生成。客户端 JS 加载后通过 hydrateRoot
              将 React 组件树与已有 DOM 匹配。如果 DOM 结构不匹配，React 会发出警告
              并回退到客户端渲染。因此 SSG 时的渲染逻辑必须与客户端完全一致。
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
