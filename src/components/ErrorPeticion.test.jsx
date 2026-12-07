import { fireEvent, render, screen } from "@testing-library/react"
import ErrorPeticion from "./ErrorPeticion"

describe("ErrorPeticion", () => {
  test("muestra título y mensaje de error", () => {
    render(
      <ErrorPeticion mensaje="Error de conexión" />
    )

    expect(
      screen.getByText("No fue posible cargar la información")
    ).toBeInTheDocument()

    expect(
      screen.getByText("Error de conexión")
    ).toBeInTheDocument()

    expect(
      screen.queryByRole("button", { name: /reintentar/i })
    ).not.toBeInTheDocument()
  })

  test("ejecuta onReintentar al presionar el botón", () => {
    const onReintentar = jest.fn()

    render(
      <ErrorPeticion
        mensaje="Error temporal"
        onReintentar={onReintentar}
      />
    )

    fireEvent.click(
      screen.getByRole("button", { name: /reintentar/i })
    )

    expect(onReintentar).toHaveBeenCalledTimes(1)
  })
})
