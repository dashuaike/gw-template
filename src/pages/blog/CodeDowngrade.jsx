import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import LikeButton from '../../components/LikeButton'

export default function CodeDowngrade() {
  return (
    <>
      <SEO
        title="前端代码降级策略：从 ES2020 到 ES5 - 技术博客"
        description="探讨现代前端项目如何通过 Babel 和 plugin-legacy 实现优雅的浏览器兼容。"
        keywords="代码降级, Babel, plugin-legacy, ES5, 浏览器兼容, polyfill"
        canonicalUrl="https://example.com/blog/code-downgrade"
      />
      <article className="article">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/blog">博客</Link>
            <span>/</span>
            <span>代码降级</span>
          </nav>

          <header className="article-header">
            <span className="blog-tag">兼容性</span>
            <h1>前端代码降级策略：从 ES2020 到 ES5</h1>
            <div className="article-meta">
              <time dateTime="2026-03-05">2026-03-05</time>
              <LikeButton slug="code-downgrade" />
            </div>
          </header>

          <section className="article-body">
            <h2>为什么需要代码降级？</h2>
            <p>
              现代 JavaScript 提供了箭头函数、可选链、空值合并等便捷语法，
              但旧版浏览器无法识别。代码降级通过 Babel 将新语法转译为 ES5，
              同时注入缺失 API 的 polyfill，确保应用在不同环境下都能正常运行。
            </p>

            <h2>@vitejs/plugin-legacy 的工作原理</h2>
            <p>
              该插件在 Vite 构建阶段自动生成两份产物：一份现代 ES Module 版本，
              一份经过 Babel 转译的 Legacy 版本。在 HTML 中通过 module/nomodule
              模式让浏览器自动选择加载哪一份，现代浏览器不会下载降级代码。
            </p>

            <h2>语法转译 vs API Polyfill</h2>
            <p>
              语法转译处理的是语言层面的新特性（如 class、async/await、解构赋值），
              而 polyfill 解决的是运行时 API 缺失（如 Promise、Array.from、Object.assign）。
              两者互补，缺一不可。plugin-legacy 使用 @babel/preset-env 统一处理两者。
            </p>

            <h2>体积与性能权衡</h2>
            <p>
              降级产物通常比现代版本大 5%~15%，额外的 polyfill 包约 50~60KB（gzip）。
              但得益于 module/nomodule 分流机制，绝大多数用户只会加载现代版本，
              只有使用旧浏览器的少数用户才会加载较大的降级包。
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
