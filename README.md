# Leandro Melo · Automação de testes

Automatizo fluxos críticos de aplicações web para detectar regressões em autenticação, compras e dados exibidos ao usuário. Organizo testes reutilizáveis, registro evidências de falha para apoiar o diagnóstico e integro as suítes Python à CI com GitHub Actions.

**[Abrir meu portfólio de QA](https://meleandromelo.github.io/meleandromelo/)**

## Projetos em destaque

Projetos em sites de demonstração, com riscos e verificações explícitos:

| Projeto | Risco e cobertura | Código e execução |
| --- | --- | --- |
| **SauceDemo · Selenium · 7 cenários** | Itens perdidos no carrinho e valores incorretos no checkout. Confere login, ordenação, persistência de itens e os cálculos de subtotal, imposto e total. | [Repositório](https://github.com/meleandromelo/Automation-Selenium-E2E) · [CI](https://github.com/meleandromelo/Automation-Selenium-E2E/actions/workflows/selenium-tests.yml) · [Relatórios e evidências](https://github.com/meleandromelo/Automation-Selenium-E2E#relatórios-e-integração-contínua) |
| **The Internet · Playwright · 8 cenários** | Controles indisponíveis após carregamento e saldos associados à pessoa errada. Confere autenticação, interações assíncronas, diálogos e linhas completas na ordenação. | [Repositório](https://github.com/meleandromelo/Automation-Playwright-E2E) · [CI](https://github.com/meleandromelo/Automation-Playwright-E2E/actions/workflows/playwright-tests.yml) · [Relatórios e evidências](https://github.com/meleandromelo/Automation-Playwright-E2E#relatórios-e-diagnóstico-de-falhas) |
| **Automation Exercise · Robot Framework · 16 cenários E2E** | Falhas de cadastro, autenticação e continuidade da compra. Oito suítes cobrem conta, catálogo, busca, carrinho, checkout, contato e newsletter. | [Repositório](https://github.com/meleandromelo/automation_exercise) · [Execução local](https://github.com/meleandromelo/automation_exercise#instalação-e-execução-no-powershell) · [Relatórios e evidências](https://github.com/meleandromelo/automation_exercise#relatórios-e-evidências) |
| **Desafio de login · Robot Framework · 3 cenários** | Acesso válido indisponível e feedback incorreto por credencial. Confere a confirmação de login e mensagens de usuário e senha inválidos. | [Repositório](https://github.com/meleandromelo/desafio-login-robot) · [Relatórios e execução local](https://github.com/meleandromelo/desafio-login-robot#instalação-e-execução) · [Cenários](https://github.com/meleandromelo/desafio-login-robot/blob/main/tests/login_tests.robot) |

Nas suítes Python, uso Pytest e Page Objects para separar as verificações das interações com a interface. Os workflows estão configurados para publicar relatórios HTML e JUnit como artefatos; falhas geram capturas e, no Playwright, traces para diagnóstico. A disponibilidade dos artefatos depende da execução e do prazo de retenção.

Os projetos Robot Framework usam palavras-chave reutilizáveis e geram relatórios HTML, logs e resultado XML localmente. O Automation Exercise também prevê capturas de falha. Ambos têm execução local documentada; a CI ainda não está configurada.

Para conhecer as asserções, consulte o [teste de checkout com Selenium](https://github.com/meleandromelo/Automation-Selenium-E2E/blob/main/tests/test_checkout.py) e os [cenários de interação com Playwright](https://github.com/meleandromelo/Automation-Playwright-E2E/blob/main/tests/test_interactions.py).
