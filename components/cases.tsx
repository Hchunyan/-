"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Cog } from "lucide-react"

const industries = [
  { id: "all", label: "全部", icon: null },
  { id: "automotive", label: "汽车零部件", icon: Car },
  { id: "mold", label: "模具制造", icon: Cog },
  { id: "machinery", label: "精密机械", icon: Cog },
]

const cases = [
  {
    id: 1,
    title: "马勒集团汽车零部件焊接",
    industry: "automotive",
    description: "为马勒集团提供汽车发动机零部件的精密氩弧焊接服务，满足严格的质量标准。",
    tags: ["氩弧焊", "汽车零部件", "批量生产"],
  },
  {
    id: 2,
    title: "精英集团模具修复焊接",
    industry: "mold",
    description: "为精英集团提供模具修复和补焊服务，延长模具使用寿命，降低生产成本。",
    tags: ["激光焊", "模具修复", "精密焊接"],
  },
  {
    id: 3,
    title: "飞尔集团精密部件焊接",
    industry: "machinery",
    description: "为飞尔集团提供精密机械部件的激光焊接服务，实现高精度焊接要求。",
    tags: ["激光焊", "精密部件", "高精度"],
  },
  {
    id: 4,
    title: "汽车模具激光熔覆",
    industry: "mold",
    description: "为汽车行业客户提供模具表面激光熔覆服务，提升模具耐磨性和使用寿命。",
    tags: ["激光焊", "熔覆", "耐磨处理"],
  },
  {
    id: 5,
    title: "不锈钢部件氩弧焊接",
    industry: "machinery",
    description: "为各类客户提供不锈钢部件的氩弧焊接服务，焊缝美观，质量可靠。",
    tags: ["氩弧焊", "不锈钢", "美观焊缝"],
  },
  {
    id: 6,
    title: "铝合金零件焊接",
    industry: "automotive",
    description: "为汽车行业提供铝合金零部件的专业焊接服务，确保焊接强度和气密性。",
    tags: ["氩弧焊", "铝合金", "气密焊接"],
  },
]

export function Cases() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredCases = activeFilter === "all" 
    ? cases 
    : cases.filter(c => c.industry === activeFilter)

  return (
    <section id="cases" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">成功案例</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            服务各行业领军企业
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            我们的专业焊接服务已成功服务马勒、精英、飞尔等知名企业
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {industries.map((industry) => (
            <Button
              key={industry.id}
              variant={activeFilter === industry.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(industry.id)}
              className={activeFilter === industry.id 
                ? "bg-primary text-primary-foreground" 
                : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }
            >
              {industry.icon && <industry.icon className="mr-1.5 h-4 w-4" />}
              {industry.label}
            </Button>
          ))}
        </div>

        {/* Cases grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCases.map((caseItem) => {
            const industryData = industries.find(i => i.id === caseItem.industry)
            const IndustryIcon = industryData?.icon
            
            return (
              <Card 
                key={caseItem.id} 
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden"
              >
                {/* Case image placeholder with gradient */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary to-muted flex items-center justify-center">
                  {IndustryIcon && (
                    <IndustryIcon className="h-16 w-16 text-primary/60 group-hover:text-primary transition-colors" />
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center rounded-full bg-background/80 backdrop-blur px-3 py-1 text-xs font-medium text-primary">
                      {industryData?.label}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {caseItem.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {caseItem.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {caseItem.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
