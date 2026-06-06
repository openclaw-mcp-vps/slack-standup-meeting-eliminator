import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Standup Eliminator — Replace Daily Standups with Async Slack Updates',
  description: 'Automated daily Slack prompts, async team updates, and digestible summary reports for managers. Kill the daily standup meeting forever.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f75ca042-a413-44c3-a471-4cc683eb0eac"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
