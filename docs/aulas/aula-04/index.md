---
title: "Aula 4: Limites, continuidade e o conceito de derivada"
numero: 4
tema: "Limites, continuidade e o conceito de derivada"
bloco: "Cálculo"
estado: "Lecionada"
data: ""
---

# Aula 4: Limites, continuidade e o conceito de derivada

{{ cabecalho_aula() }}

!!! question "A pergunta da aula"
    Quanto custa produzir mais uma unidade quando a variação é tão pequena quanto se queira?

**Ligação.** Até aqui todos os modelos eram lineares ou resolvidos por álgebra. Para falar de “custo da unidade seguinte” ou de “ritmo de variação” precisamos de uma ideia nova: o limite.

## Materiais da aula

{{ materiais() }}

## Objetivos

No fim da aula, deves ser capaz de:

- calcular limites, incluindo limites laterais, indeterminações $0/0$ e limites no infinito;
- decidir se uma função é contínua num ponto e usar o teorema de Bolzano-Cauchy para garantir que um equilíbrio existe;
- calcular uma derivada pela definição e interpretá-la como declive da tangente e como taxa de variação instantânea;
- interpretar o custo marginal e reconhecer funções contínuas sem derivada (tarifas por escalões).

## Plano da aula

| Hora | Conteúdo |
|---|---|
| 1.ª | A ideia de limite; limites laterais e limite segundo Heine; cálculo de limites e indeterminações |
| 2.ª | Limites no infinito (custo médio, juros compostos e o número $e$); continuidade e o teorema de Bolzano-Cauchy |
| 3.ª | A derivada como limite; derivada e continuidade; o custo marginal |

**O que é preciso saber:** funções e gráficos (Aula 1), modelos de mercado (Aula 2) e fatorização de polinómios.

## Conteúdos

### 1. A ideia de limite

- Uma função com um “buraco”; definição intuitiva e definição $\varepsilon$-$\delta$.
- Limite segundo Heine: o limite através de sucessões, com figura.
- Limites laterais: uma tarifa de água com salto.

### 2. Calcular limites

- Regras de cálculo e substituição direta.
- Indeterminação $0/0$: fatorizar e multiplicar pelo conjugado (passo a passo).
- Quadro das indeterminações e nota sobre operações com infinitos.
- O custo da padaria perto de um ponto.

### 3. Limites no infinito e assíntotas

- Assíntotas horizontais, verticais e oblíquas.
- Custo médio de uma central de dessalinização: economias de escala.
- Juros compostos e o número $e$: o depósito a prazo com capitalização cada vez mais frequente.
- Ler limites num gráfico.

### 4. Continuidade

- As três condições; continuidade das funções elementares e compostas.
- Tarifa por escalões sem salto.
- Teorema de Bolzano-Cauchy (valor intermédio): o equilíbrio existe; corolário e método da bissecção; o que falha sem continuidade.

### 5. O conceito de derivada

- Taxa de variação média, secante e tangente; a reta tangente.
- Derivada como limite; derivadas pela definição (constante, reta, $x^2$, $x^3$).
- Derivadas laterais; derivável implica contínua; o “bico” da tarifa por escalões (contínua mas não derivável).

### 6. Primeira aplicação: o custo marginal

- Custo marginal da padaria; custo médio e custo marginal no mesmo gráfico.

## Com software

Em Python (biblioteca *sympy*), `limit((x**2-1)/(x-1), x, 1)` dá 2 e `diff(2000+500*q+5*q**2, q)` dá `10*q + 500`. No GeoGebra, `Limite(f, 1)` e `Tangente(10, C)`.

## Leituras de apoio

- Luís, G. (ISEG); Cruz-Filipe e Engrácia; Azenha e Jerónimo.
- Sydsæter et al.; Chiang e Wainwright, cap. 6; Simon e Blume, cap. 2 e 12; Expoente 12.

As referências completas estão na página de [Referências](../../referencias.md).


{{ nav_aulas() }}
