import './globals.css'

export const metadata = {
  title: '市场事件管理后台',
  description: 'A股热点题材与全球市场事件日历管理后台'
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
