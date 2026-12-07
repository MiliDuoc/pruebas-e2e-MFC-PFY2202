describe("Viajes MFC - Pruebas E2E", () => {

  beforeEach(() => {
    cy.visit("/")
  })

  it("muestra la página principal y permite navegar a Destinos", () => {
    cy.contains("Viajes MFC").should("be.visible")

    cy.contains("Ver destinos")
      .should("be.visible")
      .click()

    cy.url().should("include", "/destinos")

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")
  })

  it("carga los destinos y permite entrar al detalle de San Pedro", () => {
    cy.contains("Ver destinos")
      .click()

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")

    cy.contains("Ver vuelos y hoteles")
      .first()
      .click()

    cy.url().should(
      "include",
      "/destino/san-pedro"
    )

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")
  })

  it("permite cambiar entre vuelos y hoteles", () => {
    cy.contains("Ver destinos")
      .click()

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")

    cy.contains("Ver vuelos y hoteles")
      .first()
      .click()

    cy.contains("LATAM", {
      timeout: 10000
    }).should("be.visible")

    cy.contains(/Hoteles \(/)
      .click()

    cy.contains("Hotel Atacama", {
      timeout: 10000
    }).should("be.visible")

    cy.contains(/Vuelos \(/)
      .click()

    cy.contains("LATAM")
      .should("be.visible")
  })

  it("simula un error GraphQL y muestra opción de reintento", () => {
    cy.contains("Ver destinos")
      .click()

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")

    cy.contains("Ver vuelos y hoteles")
      .first()
      .click()

    cy.contains("San Pedro de Atacama", {
      timeout: 10000
    }).should("be.visible")

    cy.contains("Simular error GraphQL")
      .click()

    cy.contains("Actualizar opciones")
      .click()

    cy.contains(
      "Error simulado del servidor GraphQL.",
      {
        timeout: 10000
      }
    ).should("be.visible")

    cy.contains("Reintentar consulta")
      .should("be.visible")
  })

})
