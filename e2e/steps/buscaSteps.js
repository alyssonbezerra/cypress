import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/home.page";
import BuscaPage from "../../pages/busca.page";

Given("que estou na página inicial do Gov.br", () => {
  HomePage.acessarHome();
});

When("realizo a busca por {string}", (termo) => {
  HomePage.campoBusca().type(termo);
  HomePage.botaoBuscar().click();
});

Then("deve exibir resultados relacionados ao termo buscado", () => {
  BuscaPage.resultadosBusca().should("be.visible");
});
