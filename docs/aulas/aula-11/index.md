---
title: "Aula 11: Restrições de desigualdade: condições de Kuhn-Tucker"
numero: 11
tema: "Restrições de desigualdade: condições de Kuhn-Tucker"
bloco: "Otimização"
estado: "Prevista"
data: ""
---

# Aula 11: Restrições de desigualdade: condições de Kuhn-Tucker

{{ cabecalho_aula() }}

!!! question "A pergunta da aula"
    O que muda quando as restrições são do tipo “no máximo” ou “pelo menos”, e como saber se uma restrição está mesmo a limitar a escolha?

**Ligação.** Na Aula 10 a restrição era sempre cumprida à justa: o consumidor gastava todo o rendimento. Mas uma fábrica pode não usar toda a capacidade, e uma família pode não comprar nada de um bem.

## Materiais da aula

{{ materiais() }}

## Conteúdos

### 1. Porquê desigualdades

- Orçamentos, capacidades de produção e quantidades não negativas.
- Uma variável com restrição de não negatividade: o máximo pode estar na fronteira (retoma a Aula 6).

### 2. Condições de Kuhn-Tucker

- A lagrangiana com restrições de desigualdade.
- Restrições ativas e inativas.
- Condições de complementaridade: $\lambda \geq 0$, $g \leq c$ e $\lambda\,(g - c) = 0$.
- Procedimento por casos: testar quais restrições estão ativas.
- Condições suficientes: funções côncavas e restrições convexas (ligação com a Aula 9).

### 3. Interpretação económica dos multiplicadores

- Multiplicador nulo: a restrição não limita, mais recurso não vale nada.
- Multiplicador positivo: preço-sombra de um recurso escasso.

### 4. Aplicações

- Consumidor com solução de canto: não compra um dos bens.
- Produção com capacidade limitada (conserveira com uma linha de enlatamento).
- Racionamento de água ou de energia.
- Preço de ponta e de fora de ponta (opcional).

## Leituras de apoio

**No fim do apontamento:** quadro comparativo Lagrange vs. Kuhn-Tucker, resumo, exercícios de revisão e soluções.

- Chiang e Wainwright, cap. 13; Simon e Blume, cap. 18 e 19.
- Sydsæter et al. (programação não linear).

As referências completas estão na página de [Referências](../../referencias.md).


{{ nav_aulas() }}
