# Leandro Melo · Automação de testes

Escrevo testes de ponta a ponta em Python para verificar o que chega a quem usa uma aplicação. No checkout, confiro se o preço da vitrine chega intacto ao pedido. Em interfaces assíncronas, verifico quando um controle realmente fica disponível para uso.

**[Abrir meu portfólio de QA](https://meleandromelo.github.io/meleandromelo/)**

## Projetos em destaque

| Projeto | O que eu verifico | Código e execução |
| --- | --- | --- |
| **SauceDemo · Selenium** | Sete cenários de login, ordenação, carrinho e checkout. O teste de compra recalcula subtotal, imposto e total a partir dos preços da vitrine. | [Suíte](https://github.com/meleandromelo/Automation-Selenium-E2E) · [Teste de checkout](https://github.com/meleandromelo/Automation-Selenium-E2E/blob/main/tests/test_checkout.py) · [GitHub Actions](https://github.com/meleandromelo/Automation-Selenium-E2E/actions/workflows/selenium-tests.yml) |
| **The Internet · Playwright** | Oito cenários de autenticação, controles assíncronos, diálogos e tabelas. Ao ordenar saldos, confiro se cada valor continua associado à pessoa correta. | [Suíte](https://github.com/meleandromelo/Automation-Playwright-E2E) · [Teste de ordenação](https://github.com/meleandromelo/Automation-Playwright-E2E/blob/main/tests/test_interactions.py) · [GitHub Actions](https://github.com/meleandromelo/Automation-Playwright-E2E/actions/workflows/playwright-tests.yml) |

Uso Pytest para organizar as asserções e Page Objects para concentrar as interações com a interface. Cada suíte publica relatórios HTML e JUnit no GitHub Actions. Quando um teste falha, consulto a captura de tela e, na suíte Playwright, o trace da execução.

## Robot Framework

- **[Desafio de login](https://github.com/meleandromelo/desafio-login-robot)** — três casos distinguem acesso válido, usuário inválido e senha inválida usando SeleniumLibrary.
- **[Automation Exercise](https://github.com/meleandromelo/automation_exercise)** — suíte com 16 cenários de ponta a ponta, cobrindo cadastro, autenticação, navegação e operações da conta com palavras-chave que descrevem as ações do usuário.
