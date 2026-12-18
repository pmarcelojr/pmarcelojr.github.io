---
title: "Por que eu construí uma API de fundos conta e ordem do zero"
description: "Trabalho com fundos de investimento todos os dias, mas não posso mostrar esse código. Então construí um case simulado, com dados fictícios, para provar em código o que eu faço — começando pela idempotência."
pubDate: 2026-12-18
tags: ["backend", ".NET", "idempotência", "fundos de investimento", "case prático"]
lang: pt
draft: true
---

Eu trabalho com fundos de investimento conta e ordem. É o meu dia a dia: aporte, resgate, posição do cotista, integração com sistema legado. O problema é simples: esse código eu não posso mostrar. É do banco, é interno, e ponto.

Aí fica a pergunta que todo backend de mercado financeiro conhece: como você prova o que sabe fazer se o seu melhor trabalho não pode sair da empresa?

Minha resposta foi construir um case simulado. Uma API .NET de fundos conta e ordem, do zero, com dados fictícios, sem relação nenhuma com sistema real do empregador. Não é uma cópia do que eu faço no trabalho. É o mesmo domínio, reconstruído do meu jeito, para qualquer pessoa poder abrir o código e conferir.

## O problema que eu quis resolver primeiro

Em sistema financeiro, o erro mais caro nem sempre é o sistema cair. É o sistema funcionar duas vezes.

Pensa num aporte. O cliente manda a ordem, a rede dá uma oscilada, o cliente não recebe a confirmação e tenta de novo. Se a sua API processar as duas tentativas como ordens separadas, você debitou o cliente duas vezes. Não houve queda, não houve erro no log, o sistema "funcionou". E você criou um problema de dinheiro e de confiança.

Isso tem nome: falta de idempotência. Idempotente é a operação que pode ser repetida sem mudar o resultado. Você manda uma vez ou dez vezes, o efeito é um só.

Para mim, isso não é detalhe de implementação. Em sistema financeiro, confiabilidade é funcionalidade. É o produto.

## Como eu fiz

No case, aporte e resgate exigem um header `Idempotency-Key`. Quem chama gera uma chave única para aquela ordem e manda junto. A API guarda a chave com a movimentação.

Se a mesma chave chegar de novo com os mesmos dados, a API devolve a movimentação original, com status 200 e um campo dizendo que é repetida. Não cria outra. Não debita de novo.

Se a mesma chave chegar com dados diferentes, aí é conflito: retorna 409. Porque alguém está reusando a chave para outra ordem, e isso precisa aparecer, não passar quieto.

Sem o header, retorna 400. A idempotência aqui não é opcional, é obrigatória. Foi uma decisão consciente: num domínio onde duplicar custa dinheiro, deixar a proteção como "se o cliente quiser" é transferir o risco para quem não deveria carregá-lo.

O resto segue a mesma lógica. Valor precisa ser positivo. Fundo e cotista precisam existir, senão 404. Resgate só sai se houver saldo e cotas suficientes. Erro volta em formato padrão, com código próprio, para quem consome não precisar adivinhar o que aconteceu. E a posição do cotista é derivada das movimentações, não é um número solto que alguém atualiza na mão e um dia diverge.

Dinheiro e cotas usam `decimal`. Quem já viu `float` arredondando centavo em sistema financeiro sabe por quê.

## O que esse case é, e o que ele não é

Vou ser direto: é um MVP. A persistência dessa primeira versão é em memória, atrás de interfaces. PostgreSQL com índice único na chave de idempotência e transação é a próxima fatia, e está documentado no README como próximo passo, não fingindo que já existe.

O que ele já tem de verdade: código público, testes automatizados rodando no CI a cada push, e as decisões registradas, incluindo os trade-offs. Quem quiser conferir, confere. Sem métrica inventada, sem número bonito que ninguém consegue verificar.

Para mim é isso que um case tem que ser. Não uma lista de tecnologias que eu digo que sei. Um problema real do meu domínio, uma decisão que eu consigo defender, e a prova aberta para quem quiser olhar.

O código está no GitHub: [case-fundos-conta-ordem](https://github.com/pmarcelojr/case-fundos-conta-ordem). Se você trabalha com backend financeiro e discorda de alguma decisão, me chama no LinkedIn. Discussão boa sobre trade-off é sempre bem-vinda.
