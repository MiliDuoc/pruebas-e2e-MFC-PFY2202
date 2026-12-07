import theme from "./theme"

describe("theme", () => {
  test("configura correctamente el tema principal", () => {
    expect(theme.palette.primary.main).toBe("#00695c")
    expect(theme.palette.primary.dark).toBe("#004d40")
    expect(theme.palette.secondary.main).toBe("#ef6c00")
    expect(theme.palette.background.default).toBe("#f5f7f8")
    expect(theme.shape.borderRadius).toBe(14)

    expect(theme.typography.fontFamily).toContain(
      "Segoe UI"
    )
  })
})
