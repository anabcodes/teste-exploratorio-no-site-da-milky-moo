# Relatório de Teste Exploratório: milkymoo.com.br

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../dashboard/cabecalho-relatorio-escuro.svg">
  <img alt="Relatório de teste exploratório de milkymoo.com.br. Data: 03/12/2026. Testadora: Ana Júlia de Lima Braghim. Duração: 1 hora, 9 páginas. Ambiente: Edge 158, Windows 11, desktop e mobile. 7 bugs encontrados: 1 de severidade alta, 3 médias e 3 baixas." src="../dashboard/cabecalho-relatorio-claro.svg">
</picture>

> Teste independente, sem vínculo com a Milky Moo, realizado para fins de estudo e portfólio. Nos testes de formulário foram usados apenas dados fictícios, com o mínimo de envios necessário para confirmar cada bug.

## 1. Resumo executivo

Em 1 hora de teste em 9 páginas, foram encontrados 7 bugs: 1 de severidade alta, 3 médias e 3 baixas. O mais grave é o mapa de Encontrar loja, que carrega com erro e não responde aos cliques. Os formulários de Contato aceitam e enviam dados inválidos. A correção sugerida começa pela página Encontrar loja.

## 2. Missão (charter)

Explorar as páginas públicas de milkymoo.com.br, no desktop e no mobile, com dados inválidos e fluxos alternativos, para encontrar falhas de validação, navegação e integração.

## 3. Escopo e ambiente

| Item | Detalhe |
|---|---|
| Sistema | Site da Milky Moo (milkymoo.com.br) |
| Ambiente | Produção (site público) |
| Navegador | Microsoft Edge 158.0.4370.45 (64 bits), versões desktop e mobile |
| Sistema operacional | Windows 11 |
| Acesso | Visitante, sem login (o site não tem área logada) |
| Data da sessão | 03/12/2026 |
| Duração | 1 hora |

## 4. Áreas cobertas

| Página explorada | Bugs encontrados |
|---|---|
| Encontrar loja | BUG-01, BUG-02 |
| Contato | BUG-03, BUG-04, BUG-05 (+ 2 melhorias na seção 8) |
| Cardápio | BUG-06, BUG-07 |
| Home, A Milky Moo, Nossa História, Nossas Causas, Institucional, App da Milky Moo | Nenhum |

**Fora do escopo:** o portal de franquias (franquias.milkymoo.com.br), acessado pelo botão "Seja Franqueado". É outro domínio, com outro sistema.

## 5. Abordagem e heurísticas

Teste manual e exploratório, de caixa-preta, sem acesso ao código-fonte. O console do navegador (DevTools) foi usado para registrar erros como evidência.

- **Dados inválidos e inesperados:** nome só com números, e-mail sem domínio, telefone com DDD e dígitos zerados, mensagem muito curta.
- **Campos vazios:** envio dos formulários sem preencher campos.
- **Fluxos alternativos nos formulários:** diferentes opções de assunto.
- **Responsividade:** navegação nas versões desktop e mobile.
- **Observação do console:** erros de JavaScript e de integrações.

## 6. Resumo dos bugs

| ID | Título | Severidade | Prioridade | Status |
|---|---|---|---|---|
| [BUG-01](#bug-01) | Encontrar loja: mapa do Google carrega com erro (faturamento desativado) e clicar nas lojas do mapa não faz nada | ![Alta](https://img.shields.io/badge/Alta-8f1d45?style=flat-square) | Alta | Aberto |
| [BUG-02](#bug-02) | Encontrar loja: algumas lojas aparecem com "null, 0, null, null" no lugar do endereço | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) | Alta | Aberto |
| [BUG-03](#bug-03) | Contato: formulário é enviado com e-mail inválido, sem domínio (ex.: a@j) | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) | Alta | Aberto |
| [BUG-04](#bug-04) | Contato: formulário é enviado com WhatsApp inexistente (ex.: (00) 00000-0000) | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) | Alta | Aberto |
| [BUG-05](#bug-05) | Contato: formulário é enviado com nome contendo apenas números | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) | Média | Aberto |
| [BUG-06](#bug-06) | Cardápio (mobile): ao voltar dos detalhes de um milkshake, a lista volta ao topo | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) | Média | Aberto |
| [BUG-07](#bug-07) | Cardápio (web): janela de detalhes do milkshake só fecha pelo X, não ao clicar fora | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) | Baixa | Aberto |

## 7. Detalhamento dos bugs

### BUG-01

**Encontrar loja: mapa do Google carrega com erro e clicar nas lojas do mapa não faz nada**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/encontrar-loja |
| Severidade | ![Alta](https://img.shields.io/badge/Alta-8f1d45?style=flat-square) |
| Prioridade | Alta |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos**
1. Acessar milkymoo.com.br/encontrar-loja
2. Observar o alerta exibido sobre o mapa e clicar em "Ok"
3. Clicar em um dos marcadores de loja no mapa
4. Digitar uma cidade no campo de busca (ex.: belo horizonte) e clicar em "BUSCA"
5. Abrir o console do navegador (Ctrl + Shift + I)

**Esperado:** o mapa carrega sem alertas, clicar em um marcador mostra os dados da loja e o console não exibe erros.

**Obtido:**
- Aparece o alerta "Esta página não carregou o Google Maps corretamente".
- O mapa fica escurecido com a marca d'água "For development purposes only".
- Clicar nos marcadores não faz nada. A busca e o botão "Como chegar" funcionam.
- O console mostra erros, entre eles `BillingNotEnabledMapError`, `Geocoding Service: You must enable Billing on the Google Cloud Project` e `InvalidValueError: setPosition: not a LatLng or LatLngLiteral`.

![Mapa com alerta de erro e console aberto](../evidencias/BUG-01-mapa-com-erro-e-console.png)

**Observação:** provável causa: o faturamento (billing) não está ativo no projeto do Google Cloud. Sem ele, o Geocoding falha, as coordenadas chegam vazias e geram o erro de `setPosition`. É uma correção de configuração, não necessariamente de código.

### BUG-02

**Encontrar loja: algumas lojas aparecem com "null, 0, null, null" no lugar do endereço**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/encontrar-loja |
| Severidade | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) |
| Prioridade | Alta |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos**
1. Acessar milkymoo.com.br/encontrar-loja
2. Digitar "belo horizonte" no campo de busca e clicar em BUSCA
3. Ver o primeiro item da lista: "MILKY MOO - AVENIDA ABILIO MACHADO - BELO HORIZONTE"

**Esperado:** a loja mostra o endereço completo (rua, número, cidade e estado).

**Obtido:** o endereço aparece como "null, 0, null, null". O "Como chegar" abre o Google Maps, mas não encontra a loja. Lojas afetadas encontradas (pode haver outras):
- MILKY MOO - AVENIDA ABILIO MACHADO - BELO HORIZONTE
- MILKY MOO - SHOPPING ANÁLIA FRANCO - SÃO PAULO/SP
- MILKY MOO - SHOPPING ELDORADO - SÃO PAULO/SP

![Loja com endereço null, 0, null, null](../evidencias/BUG-02-loja-sem-endereco.png)

**Observação:** os dados dessas lojas parecem faltar no cadastro, e o site exibe os valores vazios sem tratamento. Recomenda-se revisar o cadastro de todas as lojas, já que só duas cidades foram verificadas. Impacto: o cliente não consegue chegar a essas lojas pelo site.

### BUG-03

**Contato: formulário é enviado com e-mail inválido, sem domínio (ex.: a@j)**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/contato |
| Severidade | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) |
| Prioridade | Alta |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos**
1. Acessar milkymoo.com.br/contato
2. Selecionar qualquer opção em "Sobre o que você quer falar?"
3. No campo "E-mail", digitar `a@j`
4. Preencher os demais campos com dados válidos e clicar em ENVIAR

**Esperado:** o campo exige um e-mail no formato usuario@dominio.extensao, exibe uma mensagem de erro e o formulário não é enviado.

**Obtido:** o formulário é enviado com a mensagem "Formulário enviado com sucesso!".

Formulário com os dados inválidos dos BUG-03, 04 e 05, e a mensagem de sucesso após o envio:

![Formulário preenchido com dados inválidos](../evidencias/BUG-03-04-05-formulario-dados-invalidos.png)
![Mensagem Formulário enviado com sucesso](../evidencias/BUG-03-04-05-envio-com-sucesso.png)

**Observação:** provável causa: o campo usa só a validação nativa do HTML (`type="email"`), que aceita domínios sem extensão. Impacto: a empresa recebe contatos aos quais não consegue responder.

### BUG-04

**Contato: formulário é enviado com WhatsApp inexistente (ex.: (00) 00000-0000)**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/contato |
| Severidade | ![Média](https://img.shields.io/badge/M%C3%A9dia-d4537c?style=flat-square) |
| Prioridade | Alta |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos:** iguais aos do BUG-03, digitando `(00) 00000-0000` no campo "WhatsApp".

**Esperado:** o campo rejeita DDDs inexistentes e números com todos os dígitos iguais, exige um celular válido (DDD válido + 9 dígitos começando por 9) e o formulário não é enviado.

**Obtido:** o formulário é enviado com a mensagem "Formulário enviado com sucesso!". Evidência: os prints do BUG-03.

**Observação:** o campo parece validar só a quantidade de dígitos.

### BUG-05

**Contato: formulário é enviado com nome contendo apenas números**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/contato |
| Severidade | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) |
| Prioridade | Média |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos:** iguais aos do BUG-03, digitando `111` no campo "Nome e Sobrenome".

**Esperado:** o campo rejeita valores só com números, exibe uma mensagem de erro (ex.: "Informe um nome válido") e o formulário não é enviado.

**Obtido:** o formulário é enviado com a mensagem "Formulário enviado com sucesso!". Evidência: os prints do BUG-03.

### BUG-06

**Cardápio (mobile): ao voltar dos detalhes de um milkshake, a lista volta ao topo**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/cardapio |
| Severidade | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) |
| Prioridade | Média |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (visão mobile) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos**
1. Acessar milkymoo.com.br/cardapio no celular
2. Rolar a página até um milkshake do meio ou do fim da lista
3. Tocar no milkshake (abre a página de detalhes em tela cheia)
4. Tocar no botão "Voltar para o cardápio"

**Esperado:** o usuário volta para o mesmo ponto da lista onde estava.

**Obtido:** a página volta para o topo do cardápio.

![Cardápio mobile voltando ao topo](../evidencias/BUG-06-cardapio-mobile-volta-ao-topo.gif)

**Observação:** com o botão "voltar" do navegador, a posição é mantida. Os dois caminhos de volta têm comportamentos diferentes.

### BUG-07

**Cardápio (web): janela de detalhes do milkshake só fecha pelo X, não ao clicar fora**

| Campo | Detalhe |
|---|---|
| Página | milkymoo.com.br/cardapio |
| Severidade | ![Baixa](https://img.shields.io/badge/Baixa-eb9ab3?style=flat-square) |
| Prioridade | Baixa |
| Frequência | Sempre |
| Ambiente | Microsoft Edge 158.0.4370.45 (desktop) · Windows 11 |
| Pré-condições | Nenhuma |

**Passos**
1. Acessar milkymoo.com.br/cardapio em um computador
2. Clicar em qualquer milkshake da lista
3. Com a janela aberta, clicar na área escurecida fora dela

**Esperado:** a janela fecha, como acontece com os outros modais do site.

**Obtido:** a janela continua aberta. Ela só fecha pelo botão X ou pela tecla Esc.

![Janela do milkshake continua aberta após cliques fora](../evidencias/BUG-07-modal-nao-fecha-ao-clicar-fora.gif)

## 8. Dúvidas, observações e melhorias

- **Contato, campo "Mensagem":** aceita textos muito curtos (o formulário foi enviado com a mensagem "w"). Sugestão: exigir um mínimo de caracteres (ex.: 10).
- **Contato, campos obrigatórios:** os formulários não sinalizam quais campos são obrigatórios. O usuário só descobre ao tentar enviar. Sugestão: asterisco no rótulo e a legenda "* campos obrigatórios".

## 9. Riscos e pontos de atenção

**Riscos para o negócio**
- **Perda de contatos de clientes:** o formulário aceita e-mail, telefone e nome inválidos (BUG-03, 04 e 05).
- **Clientes sem acesso a lojas:** o mapa não responde e algumas lojas aparecem sem endereço (BUG-01 e 02).

**Limitações deste teste**
- A versão mobile foi simulada no navegador do computador.
- Apenas o Microsoft Edge foi usado.
- O portal de franquias não foi explorado.

## 10. Prioridade de correção

1. **BUG-01 e BUG-02 (Encontrar loja):** afetam a principal função da página. O BUG-01 provavelmente se resolve com configuração no Google Cloud.
2. **BUG-03, 04 e 05 (Contato):** uma única revisão da validação do formulário corrige os três.
3. **BUG-06, BUG-07 e as melhorias:** não impedem o uso do site e podem entrar numa melhoria de experiência.

## 11. Próximos passos

- [ ] Retestar os 7 bugs após as correções.
- [ ] Testar em um celular real e em outros navegadores (Chrome e Safari).
- [ ] Explorar o portal de franquias.
- [ ] Revisar o cadastro de endereços de todas as lojas.
- [x] Transformar os bugs em casos de teste e automatizar a regressão ([casos de teste](casos-de-teste.md)).
