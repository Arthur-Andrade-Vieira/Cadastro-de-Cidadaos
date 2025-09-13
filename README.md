# Desafio - Cadastro de Cidadãos

Esta é uma aplicação web simples para cadastrar e pesquisar cidadãos brasileiros, desenvolvida como parte de um desafio técnico.

O projeto foi construído utilizando Node.js puro, sem o uso de frameworks, e segue os princípios da Programação Orientada a Objetos.

## Requisitos

* [Node.js](https://nodejs.org/) (versão 14 ou superior)
* [NPM](https://www.npmjs.com/) (geralmente instalado junto com o Node.js)

## Como Executar a Aplicação

1.  **Clone o repositório ou baixe os arquivos**
    Copie todos os arquivos deste projeto para uma pasta em seu computador.

2.  **Abra o terminal**
    Navegue até a pasta raiz do projeto onde o arquivo `server.js` está localizado.

3.  **Inicie o servidor**
    Execute o seguinte comando no terminal:
    ```bash
    npm start
    ```
    *(Este comando utiliza o script definido no `package.json` para executar `node server.js`)*

4.  **Acesse a aplicação**
    Abra seu navegador e acesse a seguinte URL:
    [http://localhost:3000](http://localhost:3000)

## Funcionalidades

* **Cadastro de Cidadão:**
    * Formulário para inserir nome completo e CPF.
    * Validação automática para o formato do CPF.
    * Máscara de preenchimento (`000.000.000-00`) no campo CPF.
    * Impede o cadastro de CPFs ou nomes completos duplicados.
    * Exibe uma mensagem de sucesso ou erro após a tentativa de cadastro.

* **Pesquisa de Cidadão:**
    * Permite a busca por CPF ou pelo **nome completo exato**.
    * Exibe os dados do cidadão encontrado.
    * Exibe a mensagem "Cidadão não encontrado" caso a busca não retorne resultados.

## Estrutura do Projeto

* **`server.js`**: O servidor backend criado com o módulo `http` nativo do Node.js. Ele lida com as requisições de cadastro, pesquisa e serve os arquivos estáticos.
* **`/src`**: Contém a lógica de negócio da aplicação.
    * `citizen.js`: A classe que modela um cidadão.
    * `citizenRepository.js`: Uma classe que gerencia o armazenamento de cidadãos em memória, seguindo o padrão Repository.
    * `cpfValidator.js`: Contém a lógica para validação de CPF.
* **`/public`**: Contém os arquivos do frontend.
    * `index.html`: A página principal da aplicação.
    * `style.css`: A folha de estilos.
    * `script.js`: O código JavaScript do lado do cliente para interagir com o backend.
* **`/test`**: Contém os testes unitários da aplicação.
    * `citizenRepository.test.js`: Testa as regras de negócio de adição e busca de cidadãos.
* **`package.json`**: Arquivo de configuração do projeto Node.js, que define os scripts e dependências.

## Pontos de Destaque (Bônus)

Este projeto implementou todos os pontos bônus sugeridos no desafio:

* **Padrões de Projeto:**
    * **Repository Pattern:** A classe `CitizenRepository` abstrai a fonte de dados (um array em memória), facilitando futuras migrações para um banco de dados real sem impactar a lógica do servidor.
    * **Singleton:** A instância do `CitizenRepository` é única em toda a aplicação, garantindo que todos os pontos do código acessem a mesma "fonte de dados".
* **Gerenciador de Pacotes:** O `package.json` e o `npm` são utilizados para definir o projeto e gerenciar seus scripts (`start`, `test`).
* **Testes Automatizados:** Foram criados testes unitários para validar as regras de negócio do repositório, garantindo a confiabilidade do código.

## Testes Automatizados

O projeto inclui um conjunto de testes unitários para a lógica de negócio (cadastro, validações e pesquisa de cidadãos).

### Como Executar os Testes

Para rodar os testes, utilize o seguinte comando na raiz do projeto:

```bash
npm test