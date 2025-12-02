Feature: Validação da página inicial do Gov.br
  cenario: Validar elementos da home
    Given que estou na página inicial do Gov.br
    Then o título da página deve ser "gov.br"
    And o menu principal deve estar visível
