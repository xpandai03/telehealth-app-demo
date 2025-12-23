import type { AppProps } from "next/app"
import { ThemeProvider } from "@/components/theme-provider"
import { AppProvider } from "@/lib/store"
import "@/styles/globals.css"

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <AppProvider>
        <Component {...pageProps} />
      </AppProvider>
    </ThemeProvider>
  )
}
