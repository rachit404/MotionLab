"use client"

import dynamic from "next/dynamic"

const MotionLabApp = dynamic(() => import("@/components/motionlab-app"), { ssr: false, loading: () => null })

export default function MotionLabClientApp() {
  return <MotionLabApp />
}
