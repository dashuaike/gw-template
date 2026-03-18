import SEO from '../components/SEO'

export const meta = { navLabel: '首页', navOrder: 0 }

export default function Home() {
  return (
    <>
      <SEO
        title="首页 - React Vite SSG 多页网站"
        description="基于 React 18 和 Vite SSG 构建的高性能静态多页网站，支持完善的 SEO 和代码降级。"
        keywords="React, Vite, SSG, 静态站点生成, SEO优化, 多页网站"
        ogTitle="React Vite SSG 多页网站"
        canonicalUrl="https://example.com/"
      />
      <section className="hero">
        <div className="container">
          <h1>React 18 + Vite SSG 多页网站</h1>
          <p className="hero-subtitle">
            高性能静态站点生成，每页独立 SEO，完善的浏览器兼容
          </p>
          <div className="hero-actions">
            <a href="/about" className="btn btn-primary">了解更多</a>
            <a href="/blog" className="btn btn-outline">阅读博客</a>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>核心特性</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>SSG 静态生成</h3>
              <p>构建时预渲染所有页面为纯 HTML，首屏加载极快，利于搜索引擎爬取。</p>
            </div>
            <div className="feature-card">
              <h3>独立 SEO</h3>
              <p>每个页面拥有独立的 title、description、keywords 和 Open Graph 标签。</p>
            </div>
            <div className="feature-card">
              <h3>代码降级</h3>
              <p>通过 @vitejs/plugin-legacy 自动生成兼容旧浏览器的降级代码和 polyfill。</p>
            </div>
            <div className="feature-card">
              <h3>React 18</h3>
              <p>使用 React 18 的 hydrateRoot API，支持 Concurrent 特性和选择性 Hydration。</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
