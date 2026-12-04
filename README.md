# FluxoDesk

Sistema de demonstração de **solicitações de compra, aprovações e análise de gastos** para uma empresa fictícia, a **Aryley**.

> **Aviso:** este é um projeto de portfólio independente, feito para aprender
> programação, APIs e Git. A empresa Aryley, as pessoas, os setores, os produtos,
> os fornecedores e todos os valores são **fictícios**. Não há relação com nenhuma
> empresa real.

## Visão geral

Hoje o projeto tem duas partes que **ainda não estão conectadas**:

1. **Protótipo visual** (`docs/mockup-fluxodesk.html`): uma página HTML que simula o sistema inteiro no navegador, com dados inventados. É a parte mais completa.
2. **API mínima** (`src/server.js`): um servidor Node.js com Express que tem apenas a rota `GET /health`, usada para confirmar que o servidor está no ar.

O protótipo **não usa** a API. Todos os dados dele ficam dentro do próprio HTML.

## Funcionalidades do protótipo

Tudo o que está listado abaixo existe no arquivo `docs/mockup-fluxodesk.html`.

**Perfis de demonstração**
- Um seletor no topo troca entre Solicitante, Financeiro, Gestor e Diretor. Ele serve só para demonstrar o que cada perfil vê e pode fazer. **Não é login nem segurança.**

**Solicitações de compra**
- Fluxo simulado: o solicitante envia, o Financeiro analisa e depois o Gestor ou o Diretor aprova, conforme uma regra fictícia por valor (até R$ 5.000,00 aprova o Gestor; acima disso, o Diretor).
- Lista de solicitações com número, solicitante, data, valor, centro de custo, etapa, tempo aguardando e status.
- Busca, abas por status e filtros de período, centro de custo e etapa.
- Área "Aguardando minha ação", com os pedidos que o perfil atual pode decidir.
- Detalhe da solicitação com etapas, produtos, quantidades, justificativa e histórico.
- Ações "Aprovar" e "Rejeitar". A rejeição exige justificativa e fica registrada no histórico.
- "Nova solicitação" (perfil Solicitante): escolha de produtos de um catálogo fictício, quantidades, centro de custo e justificativa, com total calculado e validação dos campos.

**Análise de gastos** (menu "Relatórios", para os perfis Financeiro, Gestor e Diretor)
- Filtros de período, setor, categoria e fornecedor, com botão para limpar.
- Indicadores de valor solicitado, valor aprovado, valor em pedidos de compra e solicitações pendentes. São medidas diferentes e não devem ser confundidas.
- Gráficos de gastos por mês, por setor e por categoria, e uma tabela resumida por setor.
- Os números respondem às aprovações feitas na tela de Compras. Os meses anteriores usam um histórico fictício, criado só para a análise.

**Outros pontos**
- O layout se adapta a telas pequenas (celular).
- Os itens "Catálogo de produtos" e "Centros de custo" do menu são apenas visuais e mostram um aviso.
- Um "pedido de compra" aparece somente como informação fictícia em algumas solicitações já autorizadas. O protótipo **não gera pedidos**.

## Tecnologias atuais

- **Protótipo:** HTML, CSS e JavaScript puros, em um único arquivo, sem bibliotecas externas.
- **API:** Node.js e Express 5.

## Como visualizar o protótipo

1. Abra a pasta `docs` do projeto.
2. Dê dois cliques em `mockup-fluxodesk.html`. Ele abre no navegador, sem instalar nada.
3. Para ver a versão de celular, pressione `F12` e depois `Ctrl + Shift + M`.

Os dados ficam só na memória do navegador. Ao recarregar a página, tudo volta ao início.

## Como executar a API

Pré-requisito: [Node.js](https://nodejs.org) instalado. Estes comandos funcionam no PowerShell do Windows; usamos `npm.cmd` porque o PowerShell pode bloquear o `npm.ps1`.

```powershell
npm.cmd install
npm.cmd start
```

O comando `npm.cmd start` executa `node src/server.js`, conforme o script `start` do `package.json`. A API sobe em `http://localhost:3000`. Para testar, abra `http://localhost:3000/health` no navegador. A resposta esperada é:

```json
{ "status": "ok", "mensagem": "API funcionando" }
```

Para parar o servidor, pressione `Ctrl + C` no terminal.

## Estrutura de pastas

```
src/
  server.js                 API mínima em Node.js e Express (rota /health)
docs/
  mockup-fluxodesk.html     protótipo visual navegável
  README.md                 notas da pasta de documentação
data/
  README.md                 reservada para dados fictícios futuros
package.json                nome do projeto, dependências e script de início
LICENSE                     licença MIT
```

A pasta `data/` ainda não tem dados. Por enquanto, os dados fictícios estão dentro de `docs/mockup-fluxodesk.html`.

## Limitações

- Não existe API de compras: a única rota da API é `GET /health`.
- Não existe back-end em Python, banco de dados nem integração com o Protheus ou qualquer outro ERP.
- Os dados do protótipo não são salvos.
- Não há login real, controle de acesso, envio de e-mails ou notificações.
- Os valores, as regras de aprovação, o catálogo e os históricos são inventados e servem só para demonstração.

## Próximos passos

Estes itens são **planos futuros**, ainda não iniciados. Qualquer integração com sistemas de uma empresa real depende de autorização e dos recursos disponíveis nela.

- Construir um back-end em Python para solicitações, aprovações e análises.
- Guardar os dados em um banco de dados, em vez de somente na memória do navegador.
- Fazer a interface consumir a API, no lugar dos dados escritos dentro do HTML.
- Avaliar, se houver autorização, uma integração com o Protheus.

## Licença

[MIT](LICENSE)
