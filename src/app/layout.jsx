import './globals.css'
import { Providers } from '@/providers'
import { cookies } from 'next/headers'
import { fontVariables } from '@/lib/fonts'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Starter App',
  description: 'Starter App',
}

const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#09090b',
}

export const viewport = {
  themeColor: META_THEME_COLORS.light,
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies()
  const activeThemeValue = cookieStore.get('active_theme')?.value
  const isScaled = activeThemeValue?.endsWith('-scaled')

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={cn(
          'bg-background overscroll-none font-sans antialiased',
          activeThemeValue ? `theme-${activeThemeValue}` : '',
          isScaled ? 'theme-scaled' : '',
          fontVariables
        )}
      >
        <Providers activeThemeValue={activeThemeValue}>{children}</Providers>
      </body>
    </html>
  )
}
