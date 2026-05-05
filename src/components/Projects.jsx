function Projects() {
  // 项目数据单独放进数组，页面内容和 JSX 结构就不会混在一起。
  const projects = [
    {
      title: '个人博客页面',
      description: '使用 React 组件拆分文章列表、标签筛选和详情预览。',
      tags: ['React', 'CSS', '响应式'],
    },
    {
      title: '待办事项应用',
      description: '支持新增、完成、删除任务，用状态管理练习交互逻辑。',
      tags: ['JavaScript', 'State', 'UI'],
    },
    {
      title: '天气查询卡片',
      description: '练习接口数据展示、加载状态和移动端卡片布局。',
      tags: ['API', 'Fetch', 'Card'],
    },
  ]

  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <span>Projects</span>
        <h2>项目展示</h2>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tag-list" aria-label={`${project.title} 使用的技术`}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
