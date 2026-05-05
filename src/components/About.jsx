function About() {
  return (
    <section className="section about" id="about">
      <div className="section-heading">
        <span>About</span>
        <h2>关于我</h2>
      </div>

      <div className="about-layout">
        <p>
          我是一名正在成长中的前端开发者，熟悉 HTML、CSS、JavaScript 和
          React。写代码时，我会优先考虑页面结构是否清楚、样式是否易维护、
          用户在手机和电脑上是否都能舒服地浏览。
        </p>

        {/* 技能列表用 ul/li 表达，语义比单纯的 div 更合适。 */}
        <ul className="skill-list" aria-label="技能列表">
          <li>React 组件开发</li>
          <li>响应式页面布局</li>
          <li>HTML / CSS / JavaScript</li>
          <li>基础 UI 设计与交互</li>
        </ul>
      </div>
    </section>
  )
}

export default About
