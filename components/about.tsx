import { CheckCircle } from "lucide-react"

const certifications = [
  "ISO 9001 质量管理体系认证",
  "特种设备焊接作业资质",
  "马勒集团合格供应商",
  "精英集团合作伙伴",
]

const milestones = [
  { year: "2019", event: "公司成立，专注模具焊接服务" },
  { year: "2020", event: "成为马勒集团合格供应商" },
  { year: "2021", event: "引进激光焊接设备" },
  { year: "2023", event: "与精英、飞尔建立长期合作" },
  { year: "2025", event: "扩建自动化焊接产线" },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">关于我们</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              专业专注，服务一流企业
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              上海运禄模具科技有限公司成立于2019年，是一家专业从事模具焊接、精密焊接服务的技术型企业。我们致力于为汽车零部件、模具制造、精密机械等行业提供高品质的焊接解决方案。
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              公司深耕焊接行业，凭借过硬的技术实力和严格的质量管控，已成功服务马勒、精英、飞尔等知名企业，赢得了客户的高度认可与长期信赖。
            </p>

            {/* Certifications */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">资质认证</h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right content - Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="relative pl-12">
                  <div 
                    className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="h-3 w-3 rounded-full bg-primary" />
                  </div>
                  <div className="rounded-lg border border-border bg-card p-4 hover:border-primary/50 transition-colors">
                    <span className="text-sm font-bold text-primary">{milestone.year}</span>
                    <p className="mt-1 text-foreground">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-24 rounded-2xl bg-card border border-border p-8 lg:p-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary lg:text-5xl">6+</div>
              <div className="mt-2 text-muted-foreground">年行业经验</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary lg:text-5xl">20+</div>
              <div className="mt-2 text-muted-foreground">专业技术人员</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary lg:text-5xl">50+</div>
              <div className="mt-2 text-muted-foreground">企业客户</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary lg:text-5xl">2000+</div>
              <div className="mt-2 text-muted-foreground">成功案例</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
