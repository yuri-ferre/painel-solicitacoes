# FluxoDesk

Painel de solicitações internas para uma empresa fictícia, a **Aryley**.

> **Aviso:** este é um projeto de portfólio independente, feito para aprender
> programação, APIs e Git. A empresa Aryley, as pessoas, os setores e todos os
> dados usados aqui são **fictícios**. Não há relação com nenhuma empresa real.

## Tecnologias

- Node.js
- Express 5

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) instalado.

```bash
npm install
npm start
```

A API sobe em `http://localhost:3000`. Para testar, abra
`http://localhost:3000/health` no navegador. A resposta esperada é:

```json
{ "status": "ok", "mensagem": "API funcionando" }
```

## Estrutura de pastas

```
src/    código da aplicação
docs/   documentação do projeto
data/   dados fictícios (a partir da Etapa 2)
```

## Etapas do projeto

- [x] Primeira rota da API (`/health`)
- [ ] Etapa 1: preparar e organizar o projeto (em andamento)
- [ ] Etapa 2: modelar a empresa fictícia e os dados de exemplo
- [ ] Próximas etapas: a definir

## Licença

[MIT](LICENSE)
