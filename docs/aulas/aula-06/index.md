---
title: "Aula 6: Funções de uma variável: estudo, otimização e polinómio de Taylor"
numero: 6
tema: "Funções de uma variável: estudo, otimização e polinómio de Taylor"
bloco: "Cálculo"
estado: "Prevista"
data: ""
---

# Aula 6: Funções de uma variável: estudo, otimização e polinómio de Taylor

{{ cabecalho_aula() }}

!!! question "A pergunta da aula"
    Que quantidade, ou que preço, maximiza o lucro?

**Ligação.** Na Aula 5 aprendemos a derivar. Agora usamos a derivada para estudar uma função: onde cresce, onde atinge o máximo e qual é a sua forma.

## Materiais da aula

{{ materiais() }}

## Conteúdos

### 1. Teoremas fundamentais

- Teorema de Weierstrass: uma função contínua num intervalo fechado tem máximo e mínimo.
- Teorema de Rolle.
- Teorema de Lagrange (do valor médio), com interpretação geométrica: há um ponto onde a tangente é paralela à secante.
- Teorema de Cauchy, apresentado só como ponte para a regra seguinte.
- Aplicação: o custo marginal médio num intervalo é igual ao custo marginal em algum ponto desse intervalo.

### 2. Regra de Cauchy (L’Hôpital)

- Levantar indeterminações $0/0$ e $\infty/\infty$ com derivadas, retomando os limites da Aula 4.
- Exemplos: $\lim (e^x - 1)/x$ e $\lim \ln x / x$.
- Aplicação: o crescimento exponencial “ganha” sempre ao polinomial.

### 3. Monotonia e extremos

- Sinal da derivada e intervalos de monotonia, com quadro de sinais.
- Pontos críticos; extremos locais e globais.
- Condição de 1.ª ordem: $f'(x) = 0$.
- Condição de 2.ª ordem: $f'' < 0$ indica máximo e $f'' > 0$ indica mínimo.
- Extremos num intervalo fechado: comparar os pontos críticos com os extremos do intervalo.

### 4. Concavidade, convexidade e pontos de inflexão

- Sinal de $f''$; pontos de inflexão.
- Esboço completo do gráfico: domínio, zeros, assíntotas (Aula 4), monotonia e concavidade.
- Exemplo económico: a curva de custo total em “S” (cúbica), com rendimentos primeiro crescentes e depois decrescentes.

### 5. Polinómio de Taylor

- Aproximação de 1.ª ordem (a reta tangente da Aula 4) e de 2.ª ordem (a parábola osculadora).
- Fórmula de Taylor com resto de Lagrange e estimativa do erro.
- Fórmula de Mac-Laurin: $e^x$ e $\ln(1 + x)$.
- Aplicações: $\ln(1+r) \approx r - r^2/2$, que explica a diferença entre 3% e 2,96% da Aula 5; a regra dos 70.
- Taylor como justificação da condição de 2.ª ordem para máximos e mínimos.

### 6. Aplicações económicas de otimização

- Lucro máximo do monopolista: receita marginal = custo marginal. A padaria da Aula 5 tem $q = 30$, preço de 11 CVE por pão, e aqui verifica-se que é mesmo um máximo.
- Custo médio mínimo: custo marginal = custo médio. Na padaria, $q = 20$ e 700 CVE, agora demonstrado.
- Receita máxima: elasticidade igual a $-1$, como na água engarrafada ($P = 62{,}5$ CVE).
- Empresa em concorrência: preço = custo marginal, e o limiar de encerramento (mínimo do custo variável médio).
- Imposto que maximiza a receita fiscal: um imposto por kg no mercado do atum (curva de Laffer simples).
- Momento ótimo de venda (opcional): quando vender um ativo que se valoriza, por exemplo o vinho do Fogo a envelhecer, comparado com os juros de um depósito.

## Leituras de apoio

**No fim do apontamento:** formulário de condições de otimização, resumo, exercícios de revisão e soluções.

- Luís, G. (ISEG), cap. VII §6–7 e cap. VIII (Taylor); Cruz-Filipe e Engrácia, cap. 3; Azenha e Jerónimo (Taylor e estudo de funções).
- Sydsæter et al., cap. 8; Chiang e Wainwright, cap. 9; Simon e Blume, cap. 3 e 30.
- Expoente 12 (monotonia, concavidade, problemas de otimização ao estilo dos exames).

As referências completas estão na página de [Referências](../../referencias.md).


{{ nav_aulas() }}
