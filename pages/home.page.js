class HomePage {
  acessarHome() {
    cy.visit("https://www.gov.br/");
  }

  menuPrincipal() {
    return cy.get("nav[role='navigation']");
  }

  campoBusca() {
    return cy.get("input[type='search']");
  }

  botaoBuscar() {
    return cy.get("button[type='submit']");
  }
}

module.exports = new HomePage();
