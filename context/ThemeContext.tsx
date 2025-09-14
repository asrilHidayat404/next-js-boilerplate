"use client"

import { createContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from "react"

type Themes = "dark" | "light"

interface ThemeContextType {
  theme: Themes
  setTheme: Dispatch<SetStateAction<Themes>>
}

export const ThemeContext = createContext<ThemeContextType | null>(null)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Themes>("light")

  // ambil theme dari localStorage waktu pertama kali render
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Themes | null
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  // simpan theme ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem("theme", theme)
    // update <html class="dark"> juga di sini
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
