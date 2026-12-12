
describe('Pruebas E2E de la aplicación', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('debe mostrar el título del proyecto', () => {
    cy.contains('Proyecto Módulo 4 - Angular')
      .should('be.visible');
  });

  it('debe mostrar el mapa interactivo', () => {
    cy.contains('Mapa interactivo de Tegucigalpa')
      .should('be.visible');

    cy.get('mgl-map').should('exist');
  });

  it('debe incrementar los contadores al pulsar los botones', () => {
    cy.contains('Cambiar estado').click();

    cy.contains('Botón de animación:')
      .parent()
      .should('contain', '1');

    cy.contains('Botón de prueba').click();

    cy.contains('Botón de prueba:')
      .should('contain', '1');
  });

});
