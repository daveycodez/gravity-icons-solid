import { render } from "@solidjs/testing-library"
import { describe, expect, it } from "vitest"
import { AlarmFill, Cloud } from "./icons"

describe("gravity-icons-solid", () => {
  it("renders an icon as an svg with its default attributes", () => {
    const { container } = render(() => <Cloud />)
    const svg = container.querySelector("svg")
    expect(svg).not.toBeNull()
    expect(svg?.getAttribute("viewBox")).toBe("0 0 16 16")
    expect(svg?.getAttribute("width")).toBe("16")
    expect(svg?.querySelector("path")?.getAttribute("fill")).toBe(
      "currentColor"
    )
  })

  it("keeps non-16px icons on their own viewBox", () => {
    const { container } = render(() => <AlarmFill />)
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 17 17"
    )
  })

  it("spreads props onto the svg element", () => {
    const { container } = render(() => (
      <Cloud class="text-muted" width={24} height={24} aria-label="cloud" />
    ))
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("class")).toBe("text-muted")
    expect(svg?.getAttribute("width")).toBe("24")
    expect(svg?.getAttribute("aria-label")).toBe("cloud")
  })
})
