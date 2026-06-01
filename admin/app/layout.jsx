import './globals.css'

export const metadata = {
  title: '重要事件管理后台',
  description: '本地资讯热点题材与全球重要事件日历管理后台'
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
