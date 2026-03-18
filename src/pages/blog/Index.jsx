import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import { useBlogStore } from '../../store/useBlogStore'

export const meta = { navLabel: '博客', navOrder: 2 }

const posts = [
  {
    slug: 'vite-ssg',
    title: '使用 Vite SSG 构建高性能静态网站',
    summary:
      '详解如何利用 Vite 和 React 实现静态站点生成，提升首屏加载速度和 SEO 表现。',
    date: '2026-03-15',
    tag: 'SSG',
  },
  {
    slug: 'react-hydration',
    title: 'React 18 Hydration 机制深度解析',
    summary:
      '深入了解 React 18 的 hydrateRoot API，选择性 Hydration 如何提升交互性能。',
    date: '2026-03-10',
    tag: 'React',
  },
  {
    slug: 'code-downgrade',
    title: '前端代码降级策略：从 ES2020 到 ES5',
    summary:
      '探讨现代前端项目如何通过 Babel 和 plugin-legacy 实现优雅的浏览器兼容。',
    date: '2026-03-05',
    tag: '兼容性',
  },
]

export default function BlogIndex() {
  const likedPosts = useBlogStore((s) => s.likedPosts)

  return (
    <>
      <SEO
        title="技术博客 - React Vite SSG 多页网站"
        description="分享前端开发、SSG 静态站点生成、React 性能优化和 SEO 最佳实践的技术文章。"
        keywords="技术博客, 前端开发, SSG教程, React教程, SEO优化, Vite教程"
        ogTitle="技术博客 - 前端开发与 SSG 最佳实践"
        ogType="blog"
        canonicalUrl="https://example.com/blog"
      />
      <section className="page-header">
        <div className="container">
          <h1>技术博客</h1>
          <p>分享前端技术实践与思考</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post) => (
              <article key={post.slug} className="blog-card">
                <div className="blog-card-top">
                  <span className="blog-tag">{post.tag}</span>
                  {likedPosts.includes(post.slug) && (
                    <span className="blog-liked-badge">已赞</span>
                  )}
                </div>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.summary}</p>
                <div className="blog-card-footer">
                  <time dateTime={post.date}>{post.date}</time>
                  <Link to={`/blog/${post.slug}`} className="read-more">
                    阅读全文 &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
