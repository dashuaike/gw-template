import SEO from '../components/SEO'

export const meta = { navLabel: '联系我们', navOrder: 3 }

export default function Contact() {
  return (
    <>
      <SEO
        title="联系我们 - React Vite SSG 多页网站"
        description="有任何问题或合作意向？欢迎通过此页面联系我们，我们将尽快回复。"
        keywords="联系我们, 商务合作, 技术咨询, 在线留言"
        ogTitle="联系我们 - 随时与我们取得联系"
        canonicalUrl="https://example.com/contact"
      />
      <section className="page-header">
        <div className="container">
          <h1>联系我们</h1>
          <p>有任何问题或想法，欢迎随时联系</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>联系方式</h2>
              <div className="info-item">
                <h3>邮箱</h3>
                <p>contact@example.com</p>
              </div>
              <div className="info-item">
                <h3>电话</h3>
                <p>+86 10-1234-5678</p>
              </div>
              <div className="info-item">
                <h3>地址</h3>
                <p>北京市海淀区中关村大街 1 号</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h2>在线留言</h2>
              <div className="form-group">
                <label htmlFor="name">姓名</label>
                <input type="text" id="name" name="name" placeholder="请输入您的姓名" />
              </div>
              <div className="form-group">
                <label htmlFor="email">邮箱</label>
                <input type="email" id="email" name="email" placeholder="请输入您的邮箱" />
              </div>
              <div className="form-group">
                <label htmlFor="message">留言</label>
                <textarea id="message" name="message" rows={5} placeholder="请输入您的留言内容"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">提交留言</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
