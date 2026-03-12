"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "公司地址",
    content: "上海市沪杭公路1788-8号 顺合激光",
  },
  {
    icon: Phone,
    title: "联系电话",
    content: "陈先生：18321899530",
  },
  {
    icon: Mail,
    title: "电子邮箱",
    content: "yunlumj@163.com",
  },
  {
    icon: Clock,
    title: "工作时间",
    content: "周一至周六 08:00 - 18:00",
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      
      if (!response.ok) {
        throw new Error("提交失败，请稍后重试")
      }
      
      setSubmitted(true)
      setFormData({ name: "", company: "", phone: "", email: "", message: "" })
    } catch (err) {
      setError(err instanceof Error ? err.message : "提交失败，请稍后重试")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">联系我们</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            开启合作，共创未来
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            如有任何焊接需求或技术咨询，请随时与我们联系，专业团队将为您提供最佳解决方案
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Contact form */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">获取报价</h3>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Send className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">提交成功</h4>
                  <p className="mt-2 text-muted-foreground">我们将在24小时内与您联系</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setSubmitted(false)}
                  >
                    继续咨询
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">您的姓名</Label>
                      <Input
                        id="name"
                        required
                        placeholder="请输入姓名"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-foreground">公司名称</Label>
                      <Input
                        id="company"
                        placeholder="请输入公司名称"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>
                  
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground">联系电话</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        placeholder="请输入电话号码"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">电子邮箱</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="请输入邮箱地址"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">咨询内容</Label>
                    <Textarea
                      id="message"
                      required
                      rows={4}
                      placeholder="请描述您的焊接需求，如材质、规格、数量等"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "提交中..." : "提交咨询"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact info */}
          <div className="space-y-6">
            {contactInfo.map((item) => (
              <div 
                key={item.title} 
                className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-1 text-muted-foreground">{item.content}</p>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-muted via-secondary to-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto h-12 w-12 text-primary/60" />
                  <p className="mt-2 text-muted-foreground">地图位置</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
