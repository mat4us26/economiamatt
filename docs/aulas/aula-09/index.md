---
title: "Aula 9: Formas quadráticas, matriz hessiana e otimização livre"
numero: 9
tema: "Formas quadráticas, matriz hessiana e otimização livre"
bloco: "Otimização"
estado: "Prevista"
data: ""
---

# Aula 9: Formas quadráticas, matriz hessiana e otimização livre

{{ cabecalho_aula() }}

!!! question "A pergunta da aula"
    Como escolhe uma empresa as quantidades de dois produtos, ou os preços para dois grupos de clientes, de modo a maximizar o lucro?

**Ligação.** Na Aula 6 otimizámos funções de uma variável com a condição $f' = 0$ e o sinal de $f''$. Com várias variáveis a condição de 1.ª ordem passa a ser “todas as derivadas parciais nulas”, e o papel de $f''$ passa a ser desempenhado por uma matriz: a hessiana.

## Materiais da aula

{{ materiais() }}

## Conteúdos

### 1. Formas quadráticas

- Definição e forma matricial $x^T A x$, com $A$ simétrica (ponte com a Aula 3).
- Classificação: definida positiva, definida negativa, semidefinida, indefinida.
- Critério dos menores principais (líderes e todos os menores, para o caso semidefinido).
- Valores próprios como critério alternativo (referência breve).

### 2. Conjuntos convexos e funções côncavas e convexas

- Conjuntos convexos; o conjunto orçamental como exemplo.
- Funções côncavas e convexas em várias variáveis; ligação com a concavidade da Aula 6.
- Matriz hessiana e teste da concavidade pela hessiana.
- Quase-concavidade (ideia, para preparar a Aula 10).

### 3. Otimização livre com várias variáveis

- Condições de 1.ª ordem: gradiente nulo; pontos críticos.
- Condições de 2.ª ordem com a hessiana: máximo, mínimo e ponto de sela.
- Justificação pela fórmula de Taylor de 2.ª ordem em várias variáveis (generaliza a Aula 6).
- Extremos globais: funções côncavas e convexas.

### 4. Aplicações

- Empresa com dois produtos: quantidades que maximizam o lucro.
- Discriminação de preços entre residentes e turistas: elasticidades e preços diferentes.
- Escolha ótima dos fatores de produção pela empresa concorrencial.
- Mínimos quadrados: a reta de regressão como problema de otimização (ponte para a Econometria).

## Leituras de apoio

**No fim do apontamento:** quadro das condições de 1.ª e 2.ª ordem para uma e várias variáveis, resumo, exercícios de revisão e soluções.

- Simon e Blume, cap. 16, 17 e 21; Chiang e Wainwright, cap. 11.
- Sydsæter et al. (otimização em várias variáveis); volume 2 da Análise Matemática do ISEG.

As referências completas estão na página de [Referências](../../referencias.md).


{{ nav_aulas() }}
