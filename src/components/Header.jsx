function Header() {
  // 导航数据集中写在数组里，之后想增加菜单只要加一项即可。
  const navLinks = [
    { href: '#home', label: '首页' },
    { href: '#about', label: '关于我' },
    { href: '#projects', label: '项目' },
    { href: '#contact', label: '联系' },
  ]

  return (
    <header className="site-header">
      <a className="logo" href="#home" aria-label="回到首页">
        作品集
      </a>

      <nav className="nav" aria-label="主导航">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
