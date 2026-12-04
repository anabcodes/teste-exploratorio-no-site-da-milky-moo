# Teste Exploratório e Regressão: milkymoo.com.br

![Teste exploratório](https://img.shields.io/badge/teste-explorat%C3%B3rio-e993a7?style=flat-square)
![Bugs abertos](https://img.shields.io/badge/bugs%20abertos-7-8f1d45?style=flat-square)
![Cypress](https://img.shields.io/badge/Cypress-automa%C3%A7%C3%A3o-191919?style=flat-square&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-191919?style=flat-square&logo=javascript&logoColor=f7df1e)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-191919?style=flat-square&logo=githubactions&logoColor=white)

Projeto de portfólio de QA. Fiz um teste exploratório no site da Milky Moo, registrei os bugs, escolhi quais casos de teste deveriam virar regressão e automatizei esses casos em Cypress.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="dashboard/dashboard-escuro.svg">
  <img alt="Resumo: 7 bugs encontrados em 1 hora de teste em 9 páginas; severidade 1 alta, 3 médias e 3 baixas; 3 bugs em Contato, 2 em Encontrar loja e 2 em Cardápio; 7 casos de teste, sendo 2 smoke, 4 de regressão e 1 só reteste; 6 casos automatizados em Cypress." src="dashboard/dashboard-claro.svg">
</picture>

## 🔎 Principais achados

| | Bug | Severidade | Impacto para o negócio |
|---|---|---|---|
| 🗺️ | [O mapa de Encontrar loja carrega com erro e não responde aos cliques](docs/relatorio.md#bug-01) | ![Alta](https://img.shields.io/badge/Alta-8f1d45?style=flat-square) | O cliente não consegue localizar a loja pelo mapa |
| 📍 | [Lojas aparecem com "null, 0, null, null" no lugar do endereço](docs/relatorio.md#bug-02) | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) | O "Como chegar" não encontra essas lojas |
| ✉️ | [O formulário de contato aceita e-mail, WhatsApp e nome inválidos](docs/relatorio.md#bug-03) | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) | A empresa recebe contatos aos quais não consegue responder |

<details>
<summary><b>Ver a evidência do bug mais grave</b>: o mapa de lojas carrega com erro</summary>
<br>
<img src="evidencias/BUG-01-mapa-com-erro-e-console.png" alt="Página Encontrar loja com o alerta Esta página não carregou o Google Maps corretamente, o mapa escurecido e o console com os erros BillingNotEnabledMapError e InvalidValueError">
</details>

## 📚 O que ler

| | Documento | O que tem |
|---|---|---|
| 📊 | [**Relatório de teste**](docs/relatorio.md) | Os 7 bugs com evidências, riscos e prioridade de correção |
| ✅ | [**Casos de teste**](docs/casos-de-teste.md) | Os 7 casos de teste, um por bug, e a suíte de cada um |
| 🤖 | [**Testes automatizados**](cypress/e2e/) | Os testes em Cypress, um arquivo por página do site |

## ▶️ Como rodar os testes

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
npm ci                   # instala as versões exatas do package-lock.json
npm run cy:open          # abre a interface do Cypress
npm run test:smoke       # testes mais críticos
npm run test:regressao   # suíte completa
```

> [!NOTE]
> Os testes dos bugs ainda abertos **falham de propósito**: eles verificam o comportamento correto, então a falha mostra que o bug continua lá.

> [!IMPORTANT]
> **Nenhum teste envia formulários para a loja.** O Cypress bloqueia qualquer envio de dados (código em [cypress/support/e2e.js](cypress/support/e2e.js)) e o teste verifica se o formulário *tentou* enviar.

## 🗂️ Estrutura

```
docs/          relatório e casos de teste
cypress/       testes automatizados
evidencias/    prints e GIFs dos bugs
dashboard/     imagens do resumo (geradas por gerar.js)
```

---

<p align="center">
  Feito por <b>Ana Júlia de Lima Braghim</b><br><br>
  <a href="https://www.linkedin.com/in/anabraghim"><img src="https://img.shields.io/badge/LinkedIn-anabraghim-0a66c2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://www.instagram.com/anajcodes"><img src="https://img.shields.io/badge/Instagram-anajcodes-e4405f?style=flat-square&logo=instagram&logoColor=white" alt="Instagram"></a>
  <br><br>
  <sub>Projeto independente, sem vínculo com a Milky Moo. Usei apenas a interface pública do site.</sub>
</p>
