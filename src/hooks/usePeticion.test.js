import {
  act,
  renderHook,
  waitFor
} from "@testing-library/react"

import usePeticion from "./usePeticion"

describe("usePeticion", () => {
  test("carga datos correctamente", async () => {
    const funcion = jest.fn().mockResolvedValue({
      mensaje: "respuesta correcta"
    })

    const { result } = renderHook(() =>
      usePeticion(funcion)
    )

    expect(result.current.cargando).toBe(true)
    expect(result.current.datos).toBeNull()
    expect(result.current.error).toBeNull()

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.datos).toEqual({
      mensaje: "respuesta correcta"
    })

    expect(result.current.error).toBeNull()
    expect(funcion).toHaveBeenCalledTimes(1)
  })

  test("guarda el mensaje cuando ocurre un error", async () => {
    const funcion = jest
      .fn()
      .mockRejectedValue(
        new Error("Servicio no disponible")
      )

    const { result } = renderHook(() =>
      usePeticion(funcion)
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.datos).toBeNull()

    expect(result.current.error).toBe(
      "Servicio no disponible"
    )
  })

  test("permite reintentar la petición", async () => {
    const funcion = jest
      .fn()
      .mockRejectedValueOnce(
        new Error("Primer intento falló")
      )
      .mockResolvedValueOnce({
        ok: true
      })

    const { result } = renderHook(() =>
      usePeticion(funcion)
    )

    await waitFor(() => {
      expect(result.current.error).toBe(
        "Primer intento falló"
      )
    })

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual({
        ok: true
      })
    })

    expect(result.current.error).toBeNull()
    expect(result.current.cargando).toBe(false)
    expect(funcion).toHaveBeenCalledTimes(2)
  })

  test("ignora errores AbortError", async () => {
    const errorAbort = new Error(
      "Petición cancelada"
    )

    errorAbort.name = "AbortError"

    const funcion = jest
      .fn()
      .mockRejectedValue(errorAbort)

    const { result } = renderHook(() =>
      usePeticion(funcion)
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.error).toBeNull()
  })

  test("cancela la petición al desmontar el hook", () => {
    const funcion = jest.fn(
      () => new Promise(() => {})
    )

    const { unmount } = renderHook(() =>
      usePeticion(funcion)
    )

    const signal =
      funcion.mock.calls[0][0]

    expect(signal.aborted).toBe(false)

    unmount()

    expect(signal.aborted).toBe(true)
  })
})
