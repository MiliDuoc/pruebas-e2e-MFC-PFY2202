jest.mock("./baseUrl", () => ({
  BASE_URL: "/"
}))

import { obtenerDestinos } from "./destinosApi"

describe("obtenerDestinos", () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test("devuelve destinos cuando la respuesta es exitosa", async () => {
    const destinos = [
      {
        id: "san-pedro",
        ciudad: "San Pedro de Atacama"
      }
    ]

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(destinos)
    })

    const resultado = await obtenerDestinos()

    expect(resultado).toEqual(destinos)

    expect(fetch).toHaveBeenCalledWith(
      "/api/destinos",
      {
        signal: undefined
      }
    )
  })

  test("usa ruta de error cuando simularError es true", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue([])
    })

    await obtenerDestinos({
      simularError: true
    })

    expect(fetch).toHaveBeenCalledWith(
      "/api/destinos?error=500",
      {
        signal: undefined
      }
    )
  })

  test("lanza mensaje recibido desde servidor", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({
        mensaje:
          "No fue posible obtener los destinos."
      })
    })

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      "No fue posible obtener los destinos."
    )
  })

  test("usa mensaje por defecto si no viene mensaje", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({})
    })

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      "No fue posible obtener los destinos."
    )
  })

  test("mantiene mensaje por defecto si falla json", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockRejectedValue(
        new Error("JSON inválido")
      )
    })

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      "No fue posible obtener los destinos."
    )
  })

  test("transforma error de red en error de conexión", async () => {
    global.fetch = jest.fn().mockRejectedValue(
      new Error("Network error")
    )

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      "No fue posible conectar con el servicio de destinos."
    )
  })

  test("propaga AbortError", async () => {
    const errorAbort = new Error("Cancelado")
    errorAbort.name = "AbortError"

    global.fetch = jest.fn().mockRejectedValue(
      errorAbort
    )

    await expect(
      obtenerDestinos()
    ).rejects.toMatchObject({
      name: "AbortError"
    })
  })

  test("envía signal a fetch", async () => {
    const controller =
      new AbortController()

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue([])
    })

    await obtenerDestinos({
      signal: controller.signal
    })

    expect(fetch).toHaveBeenCalledWith(
      "/api/destinos",
      {
        signal: controller.signal
      }
    )
  })
})
