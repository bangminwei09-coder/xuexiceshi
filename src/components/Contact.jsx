function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="section-heading">
        <span>Contact</span>
        <h2>联系方式</h2>
      </div>

      <div className="contact-panel">
        <div>
          <h3>一起聊聊你的想法</h3>
          <p>
            如果你想交流前端学习、项目合作，或者只是想看看我的更多作品，
            欢迎通过下面的方式联系我。
          </p>
        </div>

        {/* 这里先写示例链接，换成你自己的邮箱和 GitHub 即可。 */}
        <div className="contact-links">
          <a href="mailto:hello@example.com">hello@example.com</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
