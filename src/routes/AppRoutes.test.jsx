import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import AppRoutes from "./AppRoutes"

jest.mock("../pages/Home", () => {
  return function HomeMock() {
    return <div>Página Home</div>
  }
})

jest.mock("../pages/Inicio", () => {
  return function InicioMock() {
    return <div>Página Destinos</div>
  }
})

jest.mock("../pages/DestinoDetalle", () => {
  return function DestinoDetalleMock() {
    return <div>Detalle Destino</div>
  }
})

jest.mock("../pages/NoEncontrado", () => {
  return function NoEncontradoMock() {
    return <div>Página 404</div>
  }
})

function renderizarRuta(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <AppRoutes />
    </MemoryRouter>
  )
}

describe("AppRoutes", () => {
  test("muestra Home en la ruta raíz", () => {
    renderizarRuta("/")

    expect(
      screen.getByText("Página Home")
    ).toBeInTheDocument()
  })

  test("muestra destinos en /destinos", () => {
    renderizarRuta("/destinos")

    expect(
      screen.getByText("Página Destinos")
    ).toBeInTheDocument()
  })

  test("muestra detalle de destino", () => {
    renderizarRuta("/destino/san-pedro")

    expect(
      screen.getByText("Detalle Destino")
    ).toBeInTheDocument()
  })

  test("muestra 404 para una ruta inexistente", () => {
    renderizarRuta("/ruta-que-no-existe")

    expect(
      screen.getByText("Página 404")
    ).toBeInTheDocument()
  })
})
