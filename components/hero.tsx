import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Award } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        {/* Animated grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/30 blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/20 blur-[96px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-4 w-4" />
            <span>专业焊接解决方案</span>
          </div>

          {/* Main headline */}
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            精密焊接
            <span className="block text-primary">铸就品质未来</span>
          </h1>

          <p className="max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed sm:text-xl">
            专注氩弧焊与激光焊技术，为航空航天、汽车制造、精密机械等行业提供高品质焊接服务
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              了解更多
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
              查看案例
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 text-primary">
                <Award className="h-5 w-5" />
                <span className="text-3xl font-bold text-foreground sm:text-4xl">6+</span>
              </div>
              <span className="mt-1 text-sm text-muted-foreground">年行业经验</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 text-primary">
                <Shield className="h-5 w-5" />
                <span className="text-3xl font-bold text-foreground sm:text-4xl">50+</span>
              </div>
              <span className="mt-1 text-sm text-muted-foreground">企业客户</span>
            </div>
            <div className="col-span-2 flex flex-col items-center sm:col-span-1">
              <div className="flex items-center gap-2 text-primary">
                <Zap className="h-5 w-5" />
                <span className="text-3xl font-bold text-foreground sm:text-4xl">99.8%</span>
              </div>
              <span className="mt-1 text-sm text-muted-foreground">焊接合格率</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-14 w-8 rounded-full border-2 border-muted-foreground/30 p-1">
          <div className="h-3 w-1.5 mx-auto rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  )
}
