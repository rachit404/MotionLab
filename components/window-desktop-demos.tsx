"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState, type ReactNode } from "react"
import { Play, RotateCcw, Monitor, Music2, Image as ImageIcon, Folder, Code2, Mail, CalendarDays, MessageCircle } from "lucide-react"
import type { AnimationItem } from "@/lib/animations"

type Ease = "easeOut" | "easeIn" | "easeInOut" | "linear"
type DockTarget = "left" | "center" | "right"
const easeValues: Record<Ease, [number, number, number, number]> = { easeOut: [0.22, 1, 0.36, 1], easeIn: [0.4, 0, 1, 1], easeInOut: [0.65, 0, 0.35, 1], linear: [0, 0, 1, 1] }
const easeLabels: Record<Ease, string> = { easeOut: "Ease out", easeIn: "Ease in", easeInOut: "Ease in out", linear: "Linear" }
const appIcons = [Monitor, Folder, ImageIcon, Music2, Mail, CalendarDays, Code2, MessageCircle]
const apps = [
  { id: "finder", title: "Finder", subtitle: "Recent files", color: "#7188a3", icon: Folder, body: "Your desktop, neatly in view.", group: "Creative" },
  { id: "photos", title: "Photos", subtitle: "Library", color: "#d28b67", icon: ImageIcon, body: "A quiet collection of moments.", group: "Creative" },
  { id: "studio", title: "Studio", subtitle: "Untitled project", color: "#8274b7", icon: Code2, body: "Ideas take shape here.", group: "Creative" },
  { id: "mail", title: "Mail", subtitle: "Inbox", color: "#5f8db7", icon: Mail, body: "Nothing urgent. Just a little space to think.", group: "Work" },
  { id: "calendar", title: "Calendar", subtitle: "Today", color: "#bf7275", icon: CalendarDays, body: "Make room for what matters.", group: "Work" },
  { id: "messages", title: "Messages", subtitle: "Conversations", color: "#659a83", icon: MessageCircle, body: "Good things are better shared.", group: "Work" },
]

function Range({ label, value, min, max, step = 1, unit = "", onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (value: number) => void }) {
  return <div className="window-control"><label>{label}<output>{Number.isInteger(value) ? value : value.toFixed(2)}{unit}</output></label><input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></div>
}

function SelectControl<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Record<T, string>; onChange: (value: T) => void }) {
  const id = `window-select-${label.toLowerCase().replaceAll(" ", "-")}`
  return <div className="window-control"><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value as T)}>{Object.entries(options).map(([key, title]) => <option key={key} value={key}>{title as string}</option>)}</select></div>
}

function WindowChrome({ title, subtitle, color, children, onMinimize }: { title: string; subtitle: string; color: string; children: ReactNode; onMinimize?: () => void }) {
  return <div className="desktop-window">
    <div className="desktop-titlebar"><div className="window-lights"><span aria-hidden="true" className="light-close" /><button aria-label="Minimize window" onClick={onMinimize} className="light-minimize" /><span aria-hidden="true" className="light-zoom" /></div><div className="desktop-window-title">{title}</div><span className="window-title-spacer" /></div>
    <div className="desktop-window-body"><div className="window-app-mark" style={{ background: color }}>{title.slice(0, 1)}</div><div className="window-body-copy"><strong>{subtitle}</strong>{children}</div></div>
  </div>
}

function Dock({ minimized, target, onRestore }: { minimized: boolean; target: DockTarget; onRestore: () => void }) {
  return <div className={`desktop-dock-target dock-${target}`}><div className="desktop-dock" aria-label="Desktop Dock">{appIcons.map((Icon, index) => index === 0 && minimized ? <button key={index} className="dock-app dock-minimized" onClick={onRestore} aria-label="Restore minimized window"><Icon size={16} strokeWidth={1.7} /><span className="dock-indicator" /></button> : <span key={index} className="dock-app" aria-hidden="true"><Icon size={16} strokeWidth={1.7} /></span>)}</div></div>
}

function DesktopBackdrop({ children, target, minimized = false, onRestore }: { children: ReactNode; target: DockTarget; minimized?: boolean; onRestore: () => void }) {
  return <div className="desktop-surface"><div className="desktop-menu"><span><Monitor size={12} /> MotionOS</span><span>File&nbsp;&nbsp; Edit&nbsp;&nbsp; View</span><span>Tue 9:41</span></div><div className="desktop-wallpaper" /><div className="desktop-icons"><span><Folder size={18} />Projects</span><span><ImageIcon size={18} />Screenshots</span></div>{children}<Dock target={target} minimized={minimized} onRestore={onRestore} /></div>
}

function MiniControls({ children, onReset }: { children: ReactNode; onReset: () => void }) {
  return <aside className="window-demo-controls"><div className="window-controls-heading"><div><span className="window-controls-kicker">LIVE TUNING</span><strong>Customize effect</strong></div><button className="window-reset" onClick={onReset} aria-label="Reset animation settings"><RotateCcw size={13} /></button></div>{children}</aside>
}

function DockTargetControl({ value, onChange }: { value: DockTarget; onChange: (value: DockTarget) => void }) {
  return <SelectControl label="Dock target position" value={value} options={{ left: "Left", center: "Center", right: "Right" }} onChange={onChange} />
}

function GenieDemo({ replay }: { replay: number }) {
  const reduceMotion = useReducedMotion()
  const [minimized, setMinimized] = useState(false)
  const [duration, setDuration] = useState(0.82)
  const [easing, setEasing] = useState<Ease>("easeInOut")
  const [target, setTarget] = useState<DockTarget>("center")
  const [intensity, setIntensity] = useState(72)
  const [direction, setDirection] = useState<"down" | "up">("down")
  const transition = { duration: reduceMotion ? 0 : duration, ease: easeValues[easing] }
  const dockLeft = target === "left" ? "10%" : target === "right" ? "82%" : "46%"
  const endX = target === "left" ? 210 : target === "right" ? 790 : 500
  const pinch = Math.max(5, 170 - intensity * 1.55)
  const startPath = "M 20 0 H 980 Q 1000 0 1000 20 V 535 Q 1000 580 1000 625 Q 1000 680 980 680 Q 500 680 20 680 Q 0 680 0 535 V 20 Q 0 0 20 0 Z"
  const endPath = `M ${endX - pinch} 0 H ${endX + pinch} Q ${endX + pinch * 0.8} 0 ${endX + pinch * 0.75} 16 V 535 Q ${endX + pinch * 0.7} 580 ${endX + 24} 625 Q ${endX + 4} 670 ${endX} 680 Q ${endX - 4} 670 ${endX - 24} 625 Q ${endX - pinch * 0.7} 580 ${endX - pinch * 0.75} 535 V 16 Q ${endX - pinch * 0.8} 0 ${endX - pinch} 0 Z`
  useEffect(() => { if (!replay) return; const startTimer = window.setTimeout(() => setMinimized(true), 0); const restoreTimer = window.setTimeout(() => setMinimized(false), (reduceMotion ? 0 : duration) * 1000 + 850); return () => { window.clearTimeout(startTimer); window.clearTimeout(restoreTimer) } }, [replay, duration, reduceMotion])
  const toggle = () => setMinimized((value) => !value)
  const easingOptions: Record<Ease, string> = easeLabels
  const directionOptions = { down: "Arc right", up: "Arc left" }
  return <div className="window-demo-layout">
    <section className="window-demo-stage" aria-label="Interactive macOS Genie desktop demonstration">
      <DesktopBackdrop target={target} minimized={minimized} onRestore={() => setMinimized(false)}>
        <div className="desktop-hint">Click the yellow control to minimize · click the Finder Dock icon to restore</div>
        <motion.svg className="genie-window-svg" viewBox="0 0 1000 680" preserveAspectRatio="none" initial={false} animate={minimized ? { left: dockLeft, top: "78%", width: "5.5%", height: "8%", opacity: 0.08, rotate: direction === "down" ? 5 : -5 } : { left: "5%", top: "13%", width: "90%", height: "67%", opacity: 1, rotate: 0 }} transition={transition} aria-hidden={minimized}>
          <defs><clipPath id="genie-window-clip"><motion.path initial={false} animate={{ d: minimized ? endPath : startPath }} transition={transition} /></clipPath></defs>
          <foreignObject x="0" y="0" width="1000" height="680" clipPath="url(#genie-window-clip)"><div className="genie-window-content"><WindowChrome title="Finder" subtitle="A familiar place to start" color="#6687a4" onMinimize={() => setMinimized(true)}><p>Recents, favorites, and everything you keep close.</p><div className="window-fake-files"><span><Folder size={21} />Design</span><span><ImageIcon size={21} />Travel</span><span><Code2 size={21} />MotionLab</span></div></WindowChrome></div></foreignObject>
        </motion.svg>
        <div className="genie-dock-target" style={{ left: target === "left" ? "12%" : target === "right" ? "84%" : "48%" }} />
      </DesktopBackdrop>
    </section>
    <MiniControls onReset={() => { setMinimized(false); setDuration(.82); setEasing("easeInOut"); setTarget("center"); setIntensity(72); setDirection("down") }}>
      <Range label="Duration" value={duration} min={.2} max={1.6} step={.05} unit="s" onChange={setDuration} /><SelectControl label="Easing" value={easing} options={easingOptions} onChange={setEasing} /><DockTargetControl value={target} onChange={setTarget} /><Range label="Deformation intensity" value={intensity} min={20} max={100} unit="%" onChange={setIntensity} /><SelectControl label="Animation direction" value={direction} options={directionOptions} onChange={setDirection} /><button className="window-play-button" onClick={toggle}><Play size={13} />{minimized ? "Restore window" : "Minimize window"}</button><span className="window-control-note">Path deformation and a changing window mesh create the Genie silhouette.</span>
    </MiniControls>
  </div>
}

function ScaleDemo({ replay }: { replay: number }) {
  const reduceMotion = useReducedMotion()
  const [minimized, setMinimized] = useState(false)
  const [duration, setDuration] = useState(.62)
  const [easing, setEasing] = useState<Ease>("easeInOut")
  const [scale, setScale] = useState(.12)
  const [opacity, setOpacity] = useState(.35)
  const [target, setTarget] = useState<DockTarget>("center")
  const [direction, setDirection] = useState<"down" | "up">("down")
  const transition = { duration: reduceMotion ? 0 : duration, ease: easeValues[easing] }
  const dockLeft = target === "left" ? "10%" : target === "right" ? "82%" : "46%"
  useEffect(() => { if (!replay) return; const startTimer = window.setTimeout(() => setMinimized(true), 0); const restoreTimer = window.setTimeout(() => setMinimized(false), (reduceMotion ? 0 : duration) * 1000 + 850); return () => { window.clearTimeout(startTimer); window.clearTimeout(restoreTimer) } }, [replay, duration, reduceMotion])
  const easingOptions: Record<Ease, string> = easeLabels
  const directionOptions = { down: "Arc right", up: "Arc left" }
  return <div className="window-demo-layout">
    <section className="window-demo-stage" aria-label="Interactive macOS scale minimize desktop demonstration"><DesktopBackdrop target={target} minimized={minimized} onRestore={() => setMinimized(false)}>
      <div className="desktop-hint">A clean scale-and-translate path · click the yellow control or Dock icon</div>
      <motion.div className="scale-window" initial={false} animate={minimized ? { left: dockLeft, top: "78%", width: "25%", height: "15%", scale, opacity, rotate: direction === "down" ? 5 : -5 } : { left: "9%", top: "17%", width: "82%", height: "59%", scale: 1, opacity: 1, rotate: 0 }} transition={transition} style={{ transformOrigin: target === "left" ? "15% 100%" : target === "right" ? "85% 100%" : "50% 100%" }}><WindowChrome title="Notes" subtitle="A smaller kind of motion" color="#b58b57" onMinimize={() => setMinimized(true)}><p>The classic minimize: scale, drift, and fade into the Dock.</p><div className="note-lines"><i /><i /><i /></div></WindowChrome></motion.div>
    </DesktopBackdrop></section>
    <MiniControls onReset={() => { setMinimized(false); setDuration(.62); setEasing("easeInOut"); setScale(.12); setOpacity(.35); setTarget("center"); setDirection("down") }}>
      <Range label="Duration" value={duration} min={.2} max={1.6} step={.05} unit="s" onChange={setDuration} /><SelectControl label="Easing" value={easing} options={easingOptions} onChange={setEasing} /><Range label="Scale intensity" value={scale} min={.05} max={.5} step={.01} onChange={setScale} /><Range label="Opacity at Dock" value={opacity} min={0} max={1} step={.05} onChange={setOpacity} /><DockTargetControl value={target} onChange={setTarget} /><SelectControl label="Movement direction" value={direction} options={directionOptions} onChange={setDirection} /><button className="window-play-button" onClick={() => setMinimized((value) => !value)}><Play size={13} />{minimized ? "Restore window" : "Minimize window"}</button><span className="window-control-note">A distinct transform-based minimize, without mesh distortion.</span>
    </MiniControls>
  </div>
}

const missionWindows = [
  { id: "finder", title: "Finder", color: "#6485a4", subtitle: "Recents" },
  { id: "notes", title: "Notes", color: "#bb9458", subtitle: "A few thoughts" },
  { id: "studio", title: "Studio", color: "#8676ba", subtitle: "Motion study" },
  { id: "photos", title: "Photos", color: "#cd806a", subtitle: "Library" },
]

function MissionControlDemo({ replay }: { replay: number }) {
  const reduceMotion = useReducedMotion()
  const [overview, setOverview] = useState(false)
  const [duration, setDuration] = useState(.72)
  const [spacing, setSpacing] = useState(28)
  const [scale, setScale] = useState(.72)
  const [arrangement, setArrangement] = useState<"grid" | "rows">("grid")
  const [easing, setEasing] = useState<Ease>("easeOut")
  const [dimming, setDimming] = useState(.42)
  const [focusedId, setFocusedId] = useState("finder")
  const transition = { duration: reduceMotion ? 0 : duration, ease: easeValues[easing], type: "tween" as const }
  const horizontalGap = Math.round(spacing * 0.65)
  const verticalGap = Math.round(spacing * 0.45)
  const layoutPositions = arrangement === "grid" ? [{ x: "5%", y: "8%" }, { x: `calc(50% + ${horizontalGap}px)`, y: "8%" }, { x: "5%", y: `calc(50% + ${verticalGap}px)` }, { x: `calc(50% + ${horizontalGap}px)`, y: `calc(50% + ${verticalGap}px)` }] : [{ x: "6%", y: "8%" }, { x: "6%", y: `calc(25% + ${spacing}px)` }, { x: "6%", y: `calc(50% + ${spacing}px)` }, { x: "6%", y: `calc(75% + ${spacing}px)` }]
  const tileWidth = arrangement === "grid" ? 40 : 86
  const tileHeight = arrangement === "grid" ? 33 : 17
  useEffect(() => { if (!replay) return; const startTimer = window.setTimeout(() => setOverview(true), 0); const exitTimer = window.setTimeout(() => setOverview(false), (reduceMotion ? 0 : duration) * 1000 + 1700); return () => { window.clearTimeout(startTimer); window.clearTimeout(exitTimer) } }, [replay, duration, reduceMotion])
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "F3") { event.preventDefault(); setOverview((value) => !value) } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey) }, [overview])
  const easingOptions: Record<Ease, string> = easeLabels
  const arrangementOptions = { grid: "Grid", rows: "Rows" }
  return <div className="window-demo-layout">
    <section className="window-demo-stage" aria-label="Interactive Mission Control desktop overview"><div className="mission-surface"><button className="mission-wallpaper" aria-label={overview ? "Exit Mission Control by selecting desktop background" : "Activate Mission Control by selecting desktop background"} onClick={() => setOverview((value) => !value)} /><motion.div className="mission-dim" animate={{ opacity: overview ? dimming : 0 }} transition={transition} /><div className="mission-label"><span>DESKTOP 1</span><strong>{overview ? "Window overview" : "Your workspace"}</strong></div>
      {missionWindows.map((window, index) => { const position = layoutPositions[index]; return <motion.button key={window.id} layout className="mission-window" aria-label={`${window.title} window${overview ? ", select to focus" : ""}`} onClick={() => { setFocusedId(window.id); setOverview(false) }} initial={false} animate={overview ? { left: position.x, top: position.y, width: `${tileWidth}%`, height: `${tileHeight}%`, scale } : window.id === focusedId ? { left: "8%", top: "18%", width: "64%", height: "60%", scale: 1 } : { left: index === 1 ? "71%" : index === 2 ? "72%" : "71%", top: index === 1 ? "18%" : index === 2 ? "39%" : "60%", width: "22%", height: "17%", scale: 1 }} transition={transition} style={{ zIndex: overview ? 10 + index : window.id === focusedId ? 8 : index + 1 }}><span className="mission-window-bar"><i style={{ background: window.color }} />{window.title}</span><span className="mission-window-inner"><b>{window.subtitle}</b><i /><i /><i /></span></motion.button> })}
      <div className="mission-dock"><span>Finder</span><span>Notes</span><span>Studio</span><span>Photos</span></div>
      <button className="mission-toggle" onClick={() => setOverview((value) => !value)}><Monitor size={13} />{overview ? "Exit overview" : "Mission Control"}<kbd>F3</kbd></button>
      <span className="mission-click-hint">{overview ? "Select a window to focus" : "Click the desktop to activate overview"}</span>
    </div></section>
    <MiniControls onReset={() => { setOverview(false); setFocusedId("finder"); setDuration(.72); setScale(.72); setArrangement("grid"); setEasing("easeOut"); setDimming(.42) }}>
      <Range label="Duration" value={duration} min={.2} max={1.5} step={.05} unit="s" onChange={setDuration} /><Range label="Window spacing" value={spacing} min={12} max={52} unit="px" onChange={setSpacing} /><Range label="Window scale" value={scale} min={.45} max={.9} step={.01} onChange={setScale} /><SelectControl label="Layout arrangement" value={arrangement} options={arrangementOptions} onChange={setArrangement} /><SelectControl label="Easing" value={easing} options={easingOptions} onChange={setEasing} /><Range label="Background dimming" value={dimming} min={0} max={.8} step={.02} onChange={setDimming} /><button className="window-play-button" onClick={() => setOverview((value) => !value)}><Play size={13} />{overview ? "Exit overview" : "Activate overview"}</button><span className="window-control-note">Keyboard: F3 toggles the overview. Focus a window, click the desktop, or use the button to exit.</span>
    </MiniControls>
  </div>
}

function StageManagerDemo({ replay }: { replay: number }) {
  const reduceMotion = useReducedMotion()
  const [group, setGroup] = useState("Creative")
  const [activeId, setActiveId] = useState("finder")
  const [duration, setDuration] = useState(.55)
  const [sideScale, setSideScale] = useState(.78)
  const [spacing, setSpacing] = useState(13)
  const [activeScale, setActiveScale] = useState(1)
  const [easing, setEasing] = useState<Ease>("easeInOut")
  const [sidePosition, setSidePosition] = useState<"left" | "right">("left")
  const groupApps = apps.filter((app) => app.group === group)
  const active = groupApps.find((app) => app.id === activeId) ?? groupApps[0]
  const sideApps = groupApps.filter((app) => app.id !== active?.id)
  const transition = { duration: reduceMotion ? 0 : duration, ease: easeValues[easing], type: "tween" as const }
  useEffect(() => { if (!replay) return; const timer = window.setTimeout(() => setActiveId((current) => { const visibleApps = apps.filter((app) => app.group === group); return visibleApps.find((app) => app.id !== current)?.id ?? current }), 0); return () => window.clearTimeout(timer) }, [replay, group])
  const groupOptions = { Creative: "Creative apps", Work: "Work apps" }
  const easingOptions: Record<Ease, string> = easeLabels
  const sideOptions = { left: "Left", right: "Right" }
  const chooseGroup = (next: string) => { setGroup(next); setActiveId(apps.find((app) => app.group === next)?.id ?? "finder") }
  return <div className="window-demo-layout">
    <section className={`window-demo-stage stage-manager-stage side-${sidePosition}`} aria-label="Interactive Stage Manager desktop demonstration"><div className="stage-manager-wallpaper" /><div className="stage-manager-topline"><span>DESKTOP</span><span>MotionLab · {group} group</span></div><AnimatePresence mode="popLayout" initial={false}><motion.div className="stage-manager-workspace" key={group} initial={{ opacity: 0, x: sidePosition === "left" ? 18 : -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: sidePosition === "left" ? -18 : 18 }} transition={transition}>
      <div className="stage-side-stack" style={{ gap: spacing }} aria-label="Recent applications">{sideApps.map((app) => { const Icon = app.icon; return <motion.button key={app.id} layoutId={`stage-app-${app.id}`} layout className="stage-side-card" style={{ scale: sideScale }} onClick={() => setActiveId(app.id)} whileHover={{ scale: Math.min(1, sideScale + .06), x: sidePosition === "left" ? 4 : -4 }} transition={transition} aria-label={`Switch to ${app.title}`}><div className="stage-side-title"><i style={{ background: app.color }} />{app.title}</div><div className="stage-side-art" style={{ background: `linear-gradient(145deg, ${app.color}66, #20212d)` }}><Icon size={19} /></div></motion.button> })}</div>
      {active && <motion.div layoutId={`stage-app-${active.id}`} layout className="stage-active-card" style={{ scale: activeScale }} transition={transition}><WindowChrome title={active.title} subtitle={active.subtitle} color={active.color}><p>{active.body}</p><div className="stage-active-content"><span style={{ background: active.color }} /><span /><span /></div></WindowChrome></motion.div>}
    </motion.div></AnimatePresence><div className="stage-group-picker" role="group" aria-label="Application groups">{Object.keys(groupOptions).map((name) => <button key={name} className={group === name ? "selected" : ""} onClick={() => chooseGroup(name)}>{groupOptions[name as keyof typeof groupOptions]}</button>)}</div><div className="stage-manager-dock"><span>Finder</span><span>Photos</span><span>Mail</span><span>Calendar</span></div></section>
    <MiniControls onReset={() => { setGroup("Creative"); setActiveId("finder"); setDuration(.55); setSideScale(.78); setSpacing(13); setActiveScale(1); setEasing("easeInOut"); setSidePosition("left") }}>
      <Range label="Transition duration" value={duration} min={.2} max={1.4} step={.05} unit="s" onChange={setDuration} /><Range label="Side-window scale" value={sideScale} min={.55} max={1} step={.01} onChange={setSideScale} /><Range label="Side-window spacing" value={spacing} min={6} max={26} unit="px" onChange={setSpacing} /><Range label="Active window scale" value={activeScale} min={.85} max={1.05} step={.01} onChange={setActiveScale} /><SelectControl label="Easing" value={easing} options={easingOptions} onChange={setEasing} /><SelectControl label="Side strip position" value={sidePosition} options={sideOptions} onChange={setSidePosition} /><div className="window-control"><label htmlFor="stage-group">Application group</label><select id="stage-group" value={group} onChange={(event) => chooseGroup(event.target.value)}><option value="Creative">Creative apps</option><option value="Work">Work apps</option></select></div><span className="window-control-note">Choose a side window to bring it forward; the current app moves into the strip.</span>
    </MiniControls>
  </div>
}

export function WindowDesktopDemo({ item, replay }: { item: AnimationItem; replay: number }) {
  if (item.name === "macOS Genie") return <GenieDemo replay={replay} />
  if (item.name === "macOS Scale") return <ScaleDemo replay={replay} />
  if (item.name === "Mission Control") return <MissionControlDemo replay={replay} />
  return <StageManagerDemo replay={replay} />
}

export function getWindowDesktopSource(name: string, format: string) {
  const shared = `import { useState } from "react"\nimport { motion } from "motion/react"\n\nconst transition = { duration: 0.65, ease: [0.65, 0, 0.35, 1] }\n`
  const snippets: Record<string, string> = {
    "macOS Genie": `${shared}\nconst expandedPath = "M 20 0 H 980 Q 1000 0 1000 20 V 535 Q 1000 580 1000 625 Q 1000 680 980 680 Q 500 680 20 680 Q 0 680 0 535 V 20 Q 0 0 20 0 Z"\nconst dockPath = "M 410 0 H 590 Q 580 0 575 16 V 535 Q 550 580 524 625 Q 504 670 500 680 Q 496 670 476 625 Q 450 580 425 535 V 16 Q 420 0 410 0 Z"\n\nexport function GenieWindow() {\n  const [minimized, setMinimized] = useState(false)\n  return (\n    <div className="desktop">\n      <motion.svg viewBox="0 0 1000 680" preserveAspectRatio="none"\n        initial={false}\n        animate={minimized ? { left: "46%", top: "78%", width: "6%", height: "8%" } : { left: "5%", top: "13%", width: "90%", height: "67%" }}\n        transition={transition}>\n        <defs><clipPath id="window-shape"><motion.path initial={false} d={minimized ? dockPath : expandedPath} transition={transition} /></clipPath></defs>\n        <foreignObject width="1000" height="680" clipPath="url(#window-shape)">\n          <div className="window-content">Finder files and window chrome</div>\n        </foreignObject>\n      </motion.svg>\n      <button onClick={() => setMinimized((value) => !value)}>{minimized ? "Restore" : "Minimize"}</button>\n    </div>\n  )\n}\n\n// Matching SVG path commands allow the rectangular window to morph into a tapered Dock ribbon.`,
    "macOS Scale": `${shared}\nexport function ScaleWindow() {\n  const [minimized, setMinimized] = useState(false)\n  return (\n    <div className="desktop">\n      <motion.div className="window" initial={false}\n        animate={minimized\n          ? { left: "46%", top: "78%", width: "25%", height: "15%", scale: 0.12, opacity: 0.35 }\n          : { left: "9%", top: "17%", width: "82%", height: "59%", scale: 1, opacity: 1 }}\n        style={{ transformOrigin: "50% 100%" }} transition={transition}>\n        Notes and window chrome\n      </motion.div>\n      <button onClick={() => setMinimized((value) => !value)}>{minimized ? "Restore" : "Minimize"}</button>\n    </div>\n  )\n}\n\n// Scale uses uniform transforms and opacity rather than a deforming clip path.`,
    "Mission Control": `${shared}\nconst windows = [\n  { id: "finder", title: "Finder" },\n  { id: "notes", title: "Notes" },\n  { id: "studio", title: "Studio" },\n  { id: "photos", title: "Photos" },\n]\nconst positions = [["5%", "8%"], ["53%", "8%"], ["5%", "53%"], ["53%", "53%"]]\n\nexport function MissionControl() {\n  const [overview, setOverview] = useState(false)\n  const [focused, setFocused] = useState("finder")\n  return (\n    <div className="desktop">\n      {windows.map((window, index) => (\n        <motion.button key={window.id} layout\n          onClick={() => { setFocused(window.id); setOverview(false) }}\n          animate={overview\n            ? { left: positions[index][0], top: positions[index][1], width: "40%", height: "33%", scale: 0.72 }\n            : window.id === focused\n              ? { left: "8%", top: "18%", width: "64%", height: "60%", scale: 1 }\n              : { left: "72%", top: String(18 + index * 18) + "%", width: "22%", height: "16%", scale: 1 }}\n          transition={transition}>{window.title}</motion.button>\n      ))}\n      <button onClick={() => setOverview((value) => !value)}>Toggle overview</button>\n    </div>\n  )\n}\n\n// Stable window identities preserve each app as its layout shifts into and out of overview.`,
    "Stage Manager": `${shared}\nconst apps = [\n  { id: "finder", title: "Finder" },\n  { id: "photos", title: "Photos" },\n  { id: "studio", title: "Studio" },\n]\n\nexport function StageManager() {\n  const [activeId, setActiveId] = useState("finder")\n  const active = apps.find((app) => app.id === activeId) ?? apps[0]\n  return (\n    <div className="workspace">\n      <aside>{apps.filter((app) => app.id !== activeId).map((app) => (\n        <motion.button key={app.id} layoutId={app.id} layout\n          onClick={() => setActiveId(app.id)} transition={transition}>\n          {app.title}\n        </motion.button>\n      ))}</aside>\n      <motion.main layoutId={active.id} layout transition={transition}>\n        {active.title} workspace\n      </motion.main>\n    </div>\n  )\n}\n\n// Shared layout IDs let an app glide between the active workspace and the side strip.`,
  }
  const code = snippets[name] ?? snippets["macOS Genie"]
  if (format === "React + CSS") return `${code}\n\n/* Essential window styling */\n.desktop { position: relative; overflow: hidden; min-height: 28rem; }\n.window { position: absolute; border-radius: 0.75rem; transform-origin: 50% 100%; will-change: transform, opacity; }\n.workspace { display: flex; gap: 1rem; min-height: 28rem; }\naside { display: flex; flex-direction: column; gap: 0.75rem; }`
  if (format === "React + Tailwind") return `${code}\n\n/* Apply utility styling to the same interactive structure */\n<div className="relative isolate min-h-[28rem] overflow-hidden rounded-2xl bg-slate-900 shadow-2xl">\n  {/* animated windows and the working controls stay inside this desktop */}\n</div>`
  return code
}
