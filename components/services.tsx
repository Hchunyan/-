import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Zap, Settings, Shield, Target, Wrench } from "lucide-react"

const services = [
  {
    icon: Flame,
    title: "氩弧焊",
    subtitle: "TIG Welding",
    description: "采用惰性气体保护，适用于不锈钢、铝合金、钛合金等材料的精密焊接，焊缝美观、强度高。",
    features: ["不锈钢焊接", "铝合金焊接", "钛合金焊接", "薄板精密焊接"],
  },
  {
    icon: Zap,
    title: "激光焊",
    subtitle: "Laser Welding",
    description: "高能量密度激光束实现快速精准焊接，热影响区小，变形量极低，适合精密部件加工。",
    features: ["微焊接", "深熔焊", "精密模具焊补", "异种材料焊接"],
  },
  {
    icon: Settings,
    title: "自动化焊接",
    subtitle: "Automated Welding",
    description: "机器人自动化焊接系统，确保焊接质量一致性，大幅提升生产效率和产能。",
    features: ["机器人焊接", "流水线焊接", "批量生产", "质量追溯"],
  },
]

const advantages = [
  {
    icon: Shield,
    title: "质量保障",
    description: "严格执行ISO 9001质量管理体系，每道焊缝都经过严格检测",
  },
  {
    icon: Target,
    title: "精准定位",
    description: "先进的定位系统确保焊接精度达到0.01mm级别",
  },
  {
    icon: Wrench,
    title: "专业设备",
    description: "引进德国、日本顶级焊接设备，确保工艺领先",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">我们的服务</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            专业焊接技术服务
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            提供全方位的精密焊接解决方案，满足各行业对高品质焊接的需求
          </p>
        </div>

        {/* Main services */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-primary text-sm font-medium">
                  {service.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advantages */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">我们的优势</h3>
          <div className="grid gap-8 sm:grid-cols-3">
            {advantages.map((advantage) => (
              <div key={advantage.title} className="flex flex-col items-center text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <advantage.icon className="h-8 w-8" />
                </div>
                <h4 className="text-lg font-semibold text-foreground">{advantage.title}</h4>
                <p className="mt-2 text-muted-foreground">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
