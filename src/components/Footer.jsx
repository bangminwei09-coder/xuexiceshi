function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      {/* 年份用 JavaScript 自动生成，明年不用手动改。 */}
      <p>© {year} Alex Portfolio. Built with React.</p>
    </footer>
  )
}

export default Footer
