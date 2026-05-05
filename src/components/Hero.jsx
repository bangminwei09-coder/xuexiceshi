function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        {/* h1 是页面最重要的标题，一页通常只放一个。 */}
        <h1>你好，我是 Alex，一名前端开发者。</h1>
        <p>
          我喜欢把想法做成清晰、好用、响应式的网站，也正在持续学习
          React、组件化开发和用户体验设计。
        </p>

        <div className="hero-actions" aria-label="主要操作">
          <a className="button primary" href="#projects">
            查看项目
          </a>
          <a className="button secondary" href="#contact">
            联系我
          </a>
        </div>
      </div>

      <div className="hero-visual">
        {/* public 文件夹里的图片可以直接用 /文件名 访问。 */}
        <img src="/portfolio-hero.png" alt="开发者工作台插画" />
      </div>
    </section>
  )
}

export default Hero
