import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/home.page";

Given("que estou na página inicial do Gov.br", () => {
  HomePage.acessarHome();
});

Then("o título da página deve ser {string}", (titulo) => {
  cy.title().should("include", titulo);
});

Then("o menu principal deve estar visível", () => {
  HomePage.menuPrincipal().should("be.visible");
});
