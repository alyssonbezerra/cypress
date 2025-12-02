Feature: Busca no Gov.br
  cenario: Buscar por um serviço público
    Given que estou na página inicial do Gov.br
    When realizo a busca por "passaporte"
    Then deve exibir resultados relacionados ao termo buscado
