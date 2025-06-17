import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from './theme-provider'
import { ReactQueryProvider } from './react-query-provider'
import { ActiveThemeProvider } from './active-theme-provider'

export function Providers({ activeThemeValue, children }) {
  return (
    <ThemeProvider
      attribute='class'
      defaultTheme='dark'
      enableSystem
      disableTransitionOnChange
    >
      <ReactQueryProvider>
        <ActiveThemeProvider initialTheme={activeThemeValue}>
          {children}
          <Toaster position='top-center' />
        </ActiveThemeProvider>
      </ReactQueryProvider>
    </ThemeProvider>
  )
}
