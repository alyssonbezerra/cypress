class BuscaPage {
  resultadosBusca() {
    return cy.get("div[class*='search-results']");
  }
}

module.exports = new BuscaPage();
