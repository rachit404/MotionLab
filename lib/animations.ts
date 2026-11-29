export type AnimationItem = { id: string; name: string; category: string; description: string; kind: string; duration: number; delay: number; easing: string; icon: string }

const groups: Record<string, string[]> = {
  Fade: ["Fade In", "Fade Out", "Fade Up", "Fade Down", "Fade Left", "Fade Right"],
  Scale: ["Scale In", "Scale Out", "Zoom In", "Zoom Out", "Pop In", "Pop Out"],
  Slide: ["Slide Up", "Slide Down", "Slide Left", "Slide Right"],
  Rotation: ["Rotate In", "Rotate Out", "Continuous Spin", "Flip X", "Flip Y"],
  "Bounce & Spring": ["Bounce In", "Bounce Out", "Spring Scale", "Elastic Pop", "Shake"],
  Blur: ["Blur In", "Blur Out", "Focus Reveal"],
  Text: ["Typewriter", "Character Reveal", "Word Reveal", "Staggered Text", "Gradient Text Reveal"],
  Hover: ["Hover Lift", "Hover Scale", "Hover Tilt", "Hover Glow", "Hover Border Reveal"],
  Loading: ["Spinner", "Pulse", "Skeleton", "Progress Indicator", "Bouncing Dots"],
  Layout: ["Expand", "Collapse", "Layout Shift", "Shared Layout Transition"],
  Scroll: ["Scroll Reveal", "Parallax", "Scroll Progress", "Staggered Scroll Reveal"],
  "Page transitions": ["Fade Transition", "Slide Transition", "Scale Transition", "Directional Transition"],
  Flip: ["Flip In X", "Flip In Y", "Flip Out X", "Flip Out Y", "Card Flip X", "Card Flip Y", "Full Flip"],
}
const icons: Record<string, string> = { Fade: "◌", Scale: "↗", Slide: "↕", Rotation: "⟳", "Bounce & Spring": "⌁", Blur: "◉", Text: "T", Hover: "✳", Loading: "◌", Layout: "▣", Scroll: "↓", "Page transitions": "⇢" }
export const categories = Object.keys(groups)
export const animations: AnimationItem[] = Object.entries(groups).flatMap(([category, names]) => names.map((name) => ({
  id: name.toLowerCase().replaceAll(" ", "-"), name, category,
  description: `${name} adds a polished ${category.toLowerCase()} motion treatment to your interface. Tune the timing and replay it to find the right feel.`,
  kind: category.toLowerCase(), duration: category === "Loading" ? 1.2 : 0.65, delay: 0, easing: category === "Bounce & Spring" ? "spring" : "easeOut", icon: icons[category],
})))
export const componentGroups = ["Buttons", "Dialogs", "Dropdowns", "Drawers", "Accordions", "Tooltips", "Toasts", "Cards", "Tabs", "Navigation"]
