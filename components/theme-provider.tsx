"use client"

import * as React from "react"
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from "next-themes"

type ThemeContextValue = {
  theme: string
  setTheme: (theme: string) => void
}

export const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
})

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <InnerThemeProvider>{children}</InnerThemeProvider>
    </NextThemesProvider>
  )
}

function InnerThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme: nextTheme, systemTheme, setTheme: setNextTheme } = useTheme()
  const [theme, setThemeState] = React.useState<string>("dark")

  React.useEffect(() => {
    if (nextTheme === "system") {
      setThemeState(systemTheme ?? "light")
    } else if (typeof nextTheme === "string") {
      setThemeState(nextTheme)
    }
  }, [nextTheme, systemTheme])

  const setTheme = (t: string) => {
    setThemeState(t)
    setNextTheme(t)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
