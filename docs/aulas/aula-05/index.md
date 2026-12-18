---
title: "Aula 5: Regras de derivação, diferencial, análise marginal e elasticidade"
numero: 5
tema: "Regras de derivação, diferencial, análise marginal e elasticidade"
bloco: "Cálculo"
estado: "Lecionada"
data: ""
---

# Aula 5: Regras de derivação, diferencial, análise marginal e elasticidade

{{ cabecalho_aula() }}

!!! question "A pergunta da aula"
    Quanto rende a unidade seguinte, e quão sensível é a procura ao preço?

**Ligação.** Na Aula 4 calculámos derivadas pela definição, com limites. Agora transformamos esses resultados em regras que se aplicam em segundos, e usamo-las nas duas perguntas centrais da microeconomia.

## Materiais da aula

{{ materiais() }}

## Objetivos

No fim da aula, deves ser capaz de:

- derivar funções com as regras da soma, do produto, do quociente e da função composta, incluindo exponenciais e logaritmos;
- calcular e interpretar derivadas de segunda ordem (rendimentos decrescentes, custo marginal crescente);
- usar o diferencial para aproximar variações;
- calcular e interpretar custo, receita e lucro marginais, e relacionar o marginal com o médio;
- calcular elasticidades (arco e pontual), relacioná-las com a receita e usar a derivada logarítmica para obter taxas de crescimento.

## Plano da aula

| Hora | Conteúdo |
|---|---|
| 1.ª | Regras básicas, produto, quociente e função composta |
| 2.ª | Exponencial e logaritmo; taxas de crescimento; derivadas de ordem superior; diferencial |
| 3.ª | Análise marginal e elasticidade |

**O que é preciso saber:** a definição de derivada e a reta tangente ([Aula 4](../aula-04/index.md)); as funções exponencial e logarítmica (Aula 1); o mercado do atum (Aula 2).

## Conteúdos

### 1. Regras básicas

- A função derivada; regras da constante, da potência (qualquer expoente real), do múltiplo e da soma.

### 2. Produto e quociente

- Demonstração da regra do produto; a receita como retângulo $P \cdot Q$.
- O marginal “puxa” o médio: $CMe' = (C' - CMe)/q$; na padaria, $CMe'(10) = -15$.

### 3. Função composta

- Regra da cadeia; o quociente obtido a partir do produto e da cadeia.
- Receita do produto marginal na conserveira: trabalhadores, produção, receita.
- Derivada da função inversa: a procura inversa do atum e a derivada de $\ln x$.

### 4. Exponencial, logaritmo e crescimento

- Derivadas de $e^x$, $a^x$ e $\ln x$, e de onde vêm; a exponencial-potência $x^x$.
- Taxa de crescimento $g = y'/y = (\ln y)'$; o depósito com $V' = 0{,}03\,V$; $1{,}03^t$ cresce a $\ln 1{,}03$, isto é, 2,96% ao ano.
- Num produto as taxas somam-se (receita do turismo: 2% + 5%); contabilidade do crescimento de Solow (1 + 1,2 + 1,4 = 3,6%).

### 5. Segunda derivada e diferencial

- Derivadas de ordem superior: custo marginal crescente ($C'' = 10$) e rendimentos marginais decrescentes na conserveira.
- Função diferenciável e diferencial $dy = f'(x)\,dx$; o erro é de ordem superior.

### 6. Análise marginal e elasticidade

- A padaria como monopólio local: receita marginal e lucro marginal ($q = 30$).
- Propensão marginal a consumir, que depende do rendimento.
- Elasticidade arco e pontual (atum); zonas elástica e inelástica da procura linear.
- Elasticidade e receita: $R'(P) = Q(1+\varepsilon)$; a água engarrafada; elasticidade constante.

## Em resumo

- Regras: $(x^\alpha)' = \alpha x^{\alpha-1}$; $(fg)' = f'g + fg'$; $(f/g)' = (f'g - fg')/g^2$; $\big(f(g(x))\big)' = f'(g(x))\,g'(x)$.
- $(e^u)' = u'e^u$ e $(\ln u)' = u'/u$. A taxa de crescimento de $y$ é $g_y = y'/y = (\ln y)'$.
- O custo médio desce enquanto o custo marginal está abaixo dele.
- Elasticidade: $\varepsilon = Q'(P)\,P/Q$, e $R'(P) = Q\,(1+\varepsilon)$.

## Com software

Em Python, `diff((3*x**2+1)**4, x)` aplica a regra da cadeia e `simplify(diff(Q,P)*P/Q)` dá a elasticidade. No GeoGebra, `Derivada(f)` desenha $f'$ e `Derivada(f, 2)` desenha $f''$.

## Leituras de apoio

- Luís, G. (ISEG); Cruz-Filipe e Engrácia; Azenha e Jerónimo.
- Sydsæter et al.; Chiang e Wainwright, cap. 7 e 10; Simon e Blume, cap. 2 a 5; Rosser e Lis.
- Marshall (1890); Solow (1957).

As referências completas estão na página de [Referências](../../referencias.md).


{{ nav_aulas() }}
