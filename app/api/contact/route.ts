import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// 指定使用 Node.js 运行时
export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, company, phone, email, message } = body

    // 验证必填字段
    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "请填写必填字段" },
        { status: 400 }
      )
    }

    // 检查是否配置了邮箱授权码
    if (!process.env.EMAIL_AUTH_CODE) {
      // 如果没有配置，记录咨询信息并返回成功（用于测试）
      console.log("新的客户咨询:", { name, company, phone, email, message })
      return NextResponse.json({ success: true, message: "咨询已收到，我们会尽快与您联系" })
    }

    // 创建 163 邮箱 SMTP 传输器
    const transporter = nodemailer.createTransport({
      host: "smtp.163.com",
      port: 465,
      secure: true,
      auth: {
        user: "yunlumj@163.com",
        pass: process.env.EMAIL_AUTH_CODE,
      },
    })

    // 发送邮件到公司邮箱
    await transporter.sendMail({
      from: '"运禄模具官网" <yunlumj@163.com>',
      to: "yunlumj@163.com",
      subject: `【网站咨询】来自 ${name} 的焊接咨询`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #d97706; border-bottom: 2px solid #d97706; padding-bottom: 10px;">
            新的客户咨询
          </h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 100px;">
                客户姓名
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">
                ${name}
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">
                公司名称
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">
                ${company || "未填写"}
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">
                联系电话
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">
                <a href="tel:${phone}" style="color: #d97706;">${phone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">
                电子邮箱
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">
                ${email ? `<a href="mailto:${email}" style="color: #d97706;">${email}</a>` : "未填写"}
              </td>
            </tr>
          </table>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #f5f5f5; border-radius: 8px;">
            <h3 style="margin-top: 0; color: #333;">咨询内容：</h3>
            <p style="color: #555; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          
          <p style="margin-top: 30px; color: #999; font-size: 12px; text-align: center;">
            此邮件由上海运禄模具科技有限公司官网自动发送
          </p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("邮件发送失败:", error)
    return NextResponse.json(
      { error: "邮件发送失败，请稍后重试" },
      { status: 500 }
    )
  }
}
