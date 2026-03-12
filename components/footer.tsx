import Link from "next/link"

const footerLinks = {
  services: [
    { label: "氩弧焊服务", href: "#services" },
    { label: "激光焊服务", href: "#services" },
    { label: "自动化焊接", href: "#services" },
    { label: "焊接咨询", href: "#contact" },
  ],
  company: [
    { label: "关于我们", href: "#about" },
    { label: "企业文化", href: "#about" },
    { label: "发展历程", href: "#about" },
    { label: "资质荣誉", href: "#about" },
  ],
  support: [
    { label: "技术支持", href: "#contact" },
    { label: "常见问题", href: "#" },
    { label: "合作洽谈", href: "#contact" },
    { label: "人才招聘", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold text-foreground">
                运禄<span className="text-primary">模具</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              上海运禄模具科技有限公司，专注精密焊接，为汽车零部件、模具制造等行业提供高品质焊接解决方案。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">焊接服务</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">关于公司</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">支持与服务</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} 上海运禄模具科技有限公司. 保留所有权利.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                隐私政策
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                服务条款
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                网站地图
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
