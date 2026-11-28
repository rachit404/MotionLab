import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = { title: "MotionLab — Explore. Animate. Build.", description: "Explore, customize, and ship production-ready React animations.", applicationName: "MotionLab" }
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0b0b0e" }, { media: "(prefers-color-scheme: light)", color: "#f6f6f8" }], width: "device-width", initialScale: 1 }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body>{children}</body></html> }
