import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import App from "./App"

jest.mock("./routes/AppRoutes", () => {
  return function AppRoutesMock() {
    return <div>Contenido de rutas</div>
  }
})

describe("App", () => {
  test("muestra la navegación principal", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    )

    expect(
      screen.getByText("Viajes MFC")
    ).toBeInTheDocument()

    expect(
      screen.getByRole("link", { name: "Inicio" })
    ).toHaveAttribute("href", "/")

    expect(
      screen.getByRole("link", { name: "Destinos" })
    ).toHaveAttribute("href", "/destinos")

    expect(
      screen.getByText("Contenido de rutas")
    ).toBeInTheDocument()
  })
})
