/* Prova de treino: Economia Matemática, Aulas 1 a 5.
   Corre inteiramente no navegador: nada é enviado nem guardado.
   Cada versão tem números diferentes e é reproduzível pela semente (#v=...). */
(function () {
  "use strict";

  /* ------------------------------------------------------------ utilitários */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function Rng(seed) {
    const f = mulberry32(seed);
    return {
      int: (a, b) => a + Math.floor(f() * (b - a + 1)),
      pick: (arr) => arr[Math.floor(f() * arr.length)],
      chance: (p) => f() < p,
      shuffle(arr) {
        const x = arr.slice();
        for (let i = x.length - 1; i > 0; i--) {
          const j = Math.floor(f() * (i + 1));
          const t = x[i]; x[i] = x[j]; x[j] = t;
        }
        return x;
      },
    };
  }

  const fmt = (x) => {
    const v = Math.round(x * 10000) / 10000;
    return String(v === 0 ? 0 : v).replace(".", ",");
  };
  const mf = (x) => fmt(x).replace(",", "{,}");
  const M = (s) => "\\(" + s + "\\)";
  const sg = (x) => (x >= 0 ? " + " + mf(x) : " - " + mf(-x));

  function poly(coefs, v) {
    const n = coefs.length - 1;
    let out = "";
    coefs.forEach((c, i) => {
      const d = n - i;
      if (c === 0) return;
      const a = Math.abs(c);
      const t = d === 0 ? mf(a) : (a === 1 ? "" : mf(a)) + v + (d > 1 ? "^" + d : "");
      out += out === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t;
    });
    return out || "0";
  }
  function lin(cs, vs) {
    let out = "";
    cs.forEach((c, i) => {
      if (c === 0) return;
      const a = Math.abs(c);
      const t = (a === 1 ? "" : mf(a)) + vs[i];
      out += out === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t;
    });
    return out || "0";
  }
  function affine(c0, c1, v) {
    const a = Math.abs(c1);
    const t = (a === 1 ? "" : mf(a)) + v;
    if (c0 === 0) return (c1 < 0 ? "-" : "") + t;
    return mf(c0) + (c1 < 0 ? " - " : " + ") + t;
  }
  function mat(rows) {
    return "\\begin{pmatrix}" + rows.map((r) => r.map(mf).join(" & ")).join(" \\\\ ") + "\\end{pmatrix}";
  }
  const det2 = (a, b, c, d) => a * d - b * c;
  function det3(m) {
    return (
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
  }

  /* resposta do aluno: aceita 3,5  3.5  7/2  -7/2  e o sinal − tipográfico */
  function parseNum(txt) {
    const t = String(txt).trim().replace(/\s+/g, "").replace(/\u2212/g, "-").replace(/,/g, ".");
    if (t === "") return null;
    let v;
    if ((t.match(/\//g) || []).length === 1) {
      const [a, b] = t.split("/");
      if (!/^[-+]?\d*\.?\d+$/.test(a) || !/^[-+]?\d*\.?\d+$/.test(b)) return null;
      v = parseFloat(a) / parseFloat(b);
    } else {
      if (!/^[-+]?\d*\.?\d+$/.test(t)) return null;
      v = parseFloat(t);
    }
    return Number.isFinite(v) ? v : null;
  }

  /* construtores de questões */
  function num(aula, id, html, resp, o) {
    return { aula, id, tipo: "num", html, resp, tol: o.tol || 0, dica: o.dica || "", expl: o.expl, p: o.p || {} };
  }
  function esc(r, aula, id, html, ops, expl, p) {
    const o = r.shuffle(ops);
    return { aula, id, tipo: "esc", html, opcoes: o.map((x) => x.t), certa: o.findIndex((x) => x.ok), expl, p: p || {} };
  }

  /* =================================================================== AULA 1 */
  function g1a(r) {
    const k = r.int(2, 6), m = k - r.int(1, 2);
    const swap = r.chance(0.5);
    const P = swap ? m : k, Q = swap ? k : m;
    const ops = [
      { t: "Suficiente, mas não necessária", ok: P > Q },
      { t: "Necessária, mas não suficiente", ok: P < Q },
      { t: "Necessária e suficiente", ok: false },
      { t: "Nem necessária nem suficiente", ok: false },
    ];
    const x0 = (P + Q) / 2;
    const expl = P > Q
      ? `Se ${M("x > " + P)}, então ${M("x > " + Q)}, porque ${M(P + " > " + Q)}: ${M("P \\Rightarrow Q")}, logo ${M("P")} é suficiente. Mas ${M("x = " + mf(x0))} verifica ${M("Q")} e não verifica ${M("P")}: a recíproca é falsa, por isso ${M("P")} não é necessária.`
      : `Se ${M("x > " + Q)}, então ${M("x > " + P)}, porque ${M(Q + " > " + P)}: ${M("Q \\Rightarrow P")}, logo ${M("P")} é necessária para ${M("Q")}. Mas ${M("x = " + mf(x0))} verifica ${M("P")} e não verifica ${M("Q")}: ${M("P")} não é suficiente.`;
    return esc(r, 1, "g1a",
      `Sejam ${M("P")}: «${M("x > " + P)}» e ${M("Q")}: «${M("x > " + Q)}», com ${M("x")} real. Em relação a ${M("Q")}, a condição ${M("P")} é:`,
      ops, expl, { P, Q });
  }
  function g1b(r) {
    const r1 = r.int(1, 8), r2 = r1 + r.int(1, 8);
    const s = r1 + r2, pr = r1 * r2;
    return num(1, "g1b",
      `O lucro de uma empresa (em milhares de CVE) é ${M("\\pi(Q) = " + poly([-1, s, -pr], "Q"))}, com ${M("Q")} a quantidade produzida. Qual é a maior quantidade para a qual o lucro é nulo (limiar de rendibilidade superior)?`,
      r2, {
        p: { r1, r2, s, pr },
        expl: `${M("\\pi(Q)=0 \\iff Q^2 " + sg(-s) + "Q" + sg(pr) + " = 0")}. Discriminante ${M("\\Delta = " + s + "^2 - 4\\cdot " + pr + " = " + (s * s - 4 * pr))}; ${M("Q = (" + s + " \\pm " + (r2 - r1) + ")/2")}, isto é, ${M("Q = " + r1)} ou ${M("Q = " + r2)}. A maior é ${M(String(r2))}.`,
      });
  }
  function g1c(r) {
    const x = r.pick([10, 20, 25, 30, 40, 50]), y = r.pick([10, 20, 25, 50]);
    const resp = ((1 + x / 100) * (1 - y / 100) - 1) * 100;
    return num(1, "g1c",
      `O preço de um bem sobe ${x}% e, no mês seguinte, desce ${y}%. Qual é a variação percentual total do preço? (Indica o resultado em %, com sinal.)`,
      resp, {
        tol: 0.01, p: { x, y },
        expl: `As variações multiplicam-se: ${M("(1+" + mf(x / 100) + ")(1-" + mf(y / 100) + ") = " + mf(Math.round((1 + x / 100) * (1 - y / 100) * 10000) / 10000))}. A variação total é ${M(mf(Math.round(resp * 100) / 100) + "\\%")}, e não ${M(mf(x - y) + "\\%")}.`,
      });
  }
  function g1d(r) {
    const A = r.int(100, 200), T = r.int(3, 6), g = r.int(3, 8);
    const B = Math.round(A * Math.pow(1 + g / 100, T));
    const resp = (Math.pow(B / A, 1 / T) - 1) * 100;
    return num(1, "g1d",
      `O PIB real de uma economia passa de ${A} para ${B} mil milhões de escudos em ${T} anos (valores ilustrativos). Qual foi a taxa de crescimento média anual composta, em %? (Duas casas decimais.)`,
      resp, {
        tol: 0.02, p: { A, B, T },
        expl: `${M("g = (x_T/x_0)^{1/T} - 1 = (" + B + "/" + A + ")^{1/" + T + "} - 1 \\approx " + mf(Math.round(resp * 100) / 100) + "\\%")} ao ano. A média simples ${M("(" + B + "/" + A + " - 1)/" + T)} sobrestima, porque ignora que cada ano cresce sobre uma base maior.`,
      });
  }
  function g1e(r) {
    let x, y, a11, a12, a21, a22;
    do {
      x = r.int(-3, 6); y = r.int(-3, 6);
      a11 = r.int(-4, 5); a12 = r.int(-4, 5); a21 = r.int(-4, 5); a22 = r.int(-4, 5);
    } while (det2(a11, a12, a21, a22) === 0 || (a11 === 0 && a12 === 0) || (a21 === 0 && a22 === 0));
    const b1 = a11 * x + a12 * y, b2 = a21 * x + a22 * y, D = det2(a11, a12, a21, a22);
    return num(1, "g1e",
      `Resolve o sistema e indica o valor de ${M("x")}: ${M("\\begin{cases}" + lin([a11, a12], ["x", "y"]) + " = " + mf(b1) + " \\\\ " + lin([a21, a22], ["x", "y"]) + " = " + mf(b2) + "\\end{cases}")}`,
      x, {
        p: { a11, a12, a21, a22, b1, b2 },
        expl: `Pela regra de Cramer, ${M("D = " + a11 + "\\cdot(" + a22 + ") - (" + a12 + ")\\cdot(" + a21 + ") = " + D)} e ${M("x = \\dfrac{" + b1 + "\\cdot(" + a22 + ") - (" + a12 + ")\\cdot " + b2 + "}{" + D + "} = " + x)}. Confirma: ${M(a11 + "\\cdot(" + x + ") + (" + a12 + ")\\cdot(" + y + ") = " + b1)}.`,
      });
  }
  function g1f(r) {
    const n = r.int(5, 12), a = r.int(1, 5), b = r.int(-3, 5);
    const resp = (a * n * (n + 1)) / 2 + b * n;
    return num(1, "g1f",
      `Calcula ${M("\\displaystyle\\sum_{i=1}^{" + n + "} (" + poly([a, b], "i") + ")")}.`,
      resp, {
        p: { n, a, b },
        expl: `Pelas propriedades do somatório, ${M(mf(a) + "\\sum i + \\sum " + mf(b) + " = " + a + "\\cdot\\dfrac{" + n + "\\cdot " + (n + 1) + "}{2} + " + n + "\\cdot(" + b + ") = " + (a * n * (n + 1)) / 2 + sg(b * n) + " = " + resp)}.`,
      });
  }
  function g1g(r) {
    let A, b;
    do { A = r.pick([40, 60, 80, 100, 120]); b = r.pick([1, 2, 4, 5]); } while (A % (2 * b) !== 0);
    const q = A / (2 * b), R = A * A / (4 * b);
    return num(1, "g1g",
      `Um monopolista enfrenta a procura ${M("P = " + A + " - " + (b === 1 ? "" : b) + "Q")}. Qual é a receita máxima que pode obter?`,
      R, {
        tol: 0.01, p: { A, b },
        expl: `${M("R(Q) = PQ = " + A + "Q - " + (b === 1 ? "" : b) + "Q^2")} é uma parábola virada para baixo, com vértice em ${M("Q = " + A + "/(2\\cdot " + b + ") = " + q)}. A receita máxima é ${M("R(" + q + ") = " + R)}.`,
      });
  }

  /* =================================================================== AULA 2 */
  function g2a(r) {
    const Ps = r.int(10, 40), b = r.int(1, 5), d = r.int(1, 5), c = r.int(10, 40);
    const a = Ps * (b + d) - c;
    return num(2, "g2a",
      `No mercado de peixe fresco, a procura e a oferta diárias são ${M("Q_d = " + affine(a, -b, "P"))} e ${M("Q_s = " + affine(-c, d, "P"))} (${M("P")} em CVE). Calcula o preço de equilíbrio.`,
      Ps, {
        p: { a, b, c, d },
        expl: `${M(mf(a) + " - " + b + "P = " + mf(-c) + " + " + d + "P \\iff " + (a + c) + " = " + (b + d) + "P \\iff P^* = " + Ps)}. Confirma: ${M("Q^* = " + (a - b * Ps) + " = " + (-c + d * Ps))}.`,
      });
  }
  function g2b(r) {
    const b = r.int(1, 6), d = r.int(1, 6), c = r.int(10, 40), a = r.int(150, 300), t = r.pick([6, 10, 12, 15]);
    const resp = (d / (b + d)) * 100;
    return num(2, "g2b",
      `Num mercado, ${M("Q_d = " + affine(a, -b, "P"))} e ${M("Q_s = " + mf(-c) + " + " + (d === 1 ? "" : d) + "(P - t)")}, onde ${M("t = " + t)} CVE é um imposto por unidade pago pelos produtores. Que percentagem do imposto acaba por ser suportada pelos consumidores? (Uma casa decimal.)`,
      resp, {
        tol: 0.1, p: { a, b, c, d, t },
        expl: `Igualando, ${M("P^*(t) = \\dfrac{a + c + d\\,t}{b + d}")}, logo o preço sobe ${M("\\Delta P = \\dfrac{d}{b+d}\\,t")} e a fração suportada pelos consumidores é ${M("\\dfrac{d}{b+d} = \\dfrac{" + d + "}{" + (b + d) + "} \\approx " + mf(Math.round(resp * 10) / 10) + "\\%")}. Quem tem a curva menos sensível ao preço suporta mais imposto.`,
      });
  }
  function g2c(r) {
    const c1 = r.pick([0.5, 0.6, 0.75, 0.8]), c0 = r.pick([20, 40, 50, 100]), I = r.pick([40, 60, 80, 100]), G = r.pick([50, 60, 100, 120]);
    const Y = (c0 + I + G) / (1 - c1);
    return num(2, "g2c",
      `Numa economia fechada, ${M("Y = C + I + G")}, com ${M("C = " + c0 + " + " + mf(c1) + "Y")}, ${M("I = " + I)} e ${M("G = " + G)} (mil milhões de CVE). Calcula o rendimento de equilíbrio ${M("Y^*")}. (Duas casas decimais.)`,
      Y, {
        tol: 0.01, p: { c0, c1, I, G },
        expl: `${M("Y = " + c0 + " + " + mf(c1) + "Y + " + I + " + " + G + " \\iff (1-" + mf(c1) + ")Y = " + (c0 + I + G) + " \\iff Y^* = \\dfrac{" + (c0 + I + G) + "}{" + mf(1 - c1) + "} \\approx " + mf(Math.round(Y * 100) / 100))}. O multiplicador é ${M("1/(1-c_1) = " + mf(Math.round(100 / (1 - c1)) / 100))}.`,
      });
  }
  function g2d(r) {
    const c1 = r.pick([0.6, 0.7, 0.75, 0.8]), m1 = r.pick([0.1, 0.2, 0.3]), dX = r.pick([10, 20, 30, 40]);
    const k = 1 / (1 - c1 + m1);
    return num(2, "g2d",
      `Numa economia aberta, ${M("Y = C + I + G + X - M")}, com ${M("C = c_0 + " + mf(c1) + "Y")} e ${M("M = m_0 + " + mf(m1) + "Y")}. Se as exportações ${M("X")} aumentarem ${dX} (mil milhões de CVE), quanto aumenta o rendimento de equilíbrio? (Duas casas decimais.)`,
      dX * k, {
        tol: 0.01, p: { c1, m1, dX },
        expl: `O multiplicador é ${M("\\dfrac{1}{1 - c_1 + m_1} = \\dfrac{1}{1 - " + mf(c1) + " + " + mf(m1) + "} = " + mf(Math.round(k * 10000) / 10000))}, logo ${M("\\Delta Y^* = " + dX + "\\cdot " + mf(Math.round(k * 10000) / 10000) + " \\approx " + mf(Math.round(dX * k * 100) / 100))}. As importações fazem parte de cada escudo “fugir”, e reduzem o multiplicador.`,
      });
  }
  function g2e(r) {
    const b = r.int(2, 6);
    const caso = r.pick(["conv", "div", "const"]);
    const d = caso === "conv" ? r.int(1, b - 1) : caso === "div" ? b + r.int(1, 4) : b;
    const res = d < b ? 0 : d > b ? 1 : 2;
    const ops = [
      { t: "Converge para o equilíbrio", ok: res === 0 },
      { t: "Afasta-se do equilíbrio, com oscilações cada vez maiores", ok: res === 1 },
      { t: "Oscila indefinidamente, sem convergir nem divergir", ok: res === 2 },
    ];
    return esc(r, 2, "g2e",
      `Num mercado agrícola, a procura é ${M("Q^d_t = a - " + (b === 1 ? "" : b) + "P_t")} e a oferta, decidida um período antes, é ${M("Q^s_t = -c + " + (d === 1 ? "" : d) + "P_{t-1}")}. Neste modelo (a teia de aranha), a sequência dos preços:`,
      ops,
      `Igualando oferta e procura, ${M("P_t = \\dfrac{a+c}{" + b + "} - \\dfrac{" + d + "}{" + b + "}P_{t-1}")}. O coeficiente ${M("-d/b = -" + d + "/" + b)} tem módulo ${d < b ? "menor" : d > b ? "maior" : "igual"} a 1, por isso o preço ${res === 0 ? "converge (oscilando) para o equilíbrio" : res === 1 ? "se afasta do equilíbrio" : "oscila sem convergir"}.`,
      { b, d });
  }
  function g2f(r) {
    const cen = r.pick([
      ["noites de hotel", "N", "o número de turistas"],
      ["peixe fresco", "Y", "o rendimento dos consumidores"],
      ["peixe fresco", "P_f", "o preço do frango"],
    ]);
    const ops = [
      { t: "O preço de equilíbrio " + M("P"), ok: false },
      { t: "A quantidade de equilíbrio " + M("Q"), ok: false },
      { t: cen[2].charAt(0).toUpperCase() + cen[2].slice(1) + ", " + M(cen[1]), ok: true },
      { t: "Nenhuma: todas as variáveis são endógenas", ok: false },
    ];
    return esc(r, 2, "g2f",
      `No mercado de ${cen[0]}, ${M("Q_d = a - bP + e" + cen[1])} e ${M("Q_s = -c + dP")}, em que ${cen[2]} (${M(cen[1])}) é determinado fora do modelo. Qual é a variável exógena?`,
      ops,
      `As variáveis endógenas são as que o modelo determina (${M("P")} e ${M("Q")}). Uma variável exógena é dada de fora e, quando muda, desloca uma curva: aqui, ${M(cen[1])} desloca a procura. ${M("a, b, c, d, e")} são parâmetros.`,
      { cen });
  }

  /* =================================================================== AULA 3 */
  function g3a(r) {
    const a = r.int(-5, 9), b = r.int(-5, 9), c = r.int(-5, 9), d = r.int(-5, 9);
    const D = det2(a, b, c, d);
    return num(3, "g3a", `Calcula o determinante de ${M("A = " + mat([[a, b], [c, d]]))}.`, D, {
      p: { a, b, c, d },
      expl: `${M("\\det A = ad - bc = " + a + "\\cdot(" + d + ") - (" + b + ")\\cdot(" + c + ") = " + D)}.`,
    });
  }
  function g3b(r) {
    const m = [0, 1, 2].map(() => [0, 1, 2].map(() => r.int(-2, 4)));
    const D = det3(m);
    const sarrus = m[0][0] * m[1][1] * m[2][2] + m[0][1] * m[1][2] * m[2][0] + m[0][2] * m[1][0] * m[2][1];
    const neg = m[0][2] * m[1][1] * m[2][0] + m[0][0] * m[1][2] * m[2][1] + m[0][1] * m[1][0] * m[2][2];
    return num(3, "g3b", `Calcula o determinante de ${M("A = " + mat(m))} (regra de Sarrus ou desenvolvimento de Laplace).`, D, {
      p: { m },
      expl: `Regra de Sarrus: soma das diagonais principais ${M("= " + sarrus)}, menos a soma das diagonais secundárias ${M("= " + neg)}. Então ${M("\\det A = " + sarrus + " - (" + neg + ") = " + D)}.`,
    });
  }
  function g3c(r) {
    const A = [[r.int(-3, 5), r.int(-3, 5)], [r.int(-3, 5), r.int(-3, 5)]];
    const B = [[r.int(-3, 5), r.int(-3, 5)], [r.int(-3, 5), r.int(-3, 5)]];
    const i = r.int(0, 1), j = r.int(0, 1);
    const v = A[i][0] * B[0][j] + A[i][1] * B[1][j];
    return num(3, "g3c",
      `Sejam ${M("A = " + mat(A))} e ${M("B = " + mat(B))}. Qual é o elemento da linha ${i + 1}, coluna ${j + 1}, de ${M("AB")}?`,
      v, {
        p: { A, B, i, j },
        expl: `${M("(AB)_{" + (i + 1) + (j + 1) + "} = a_{" + (i + 1) + "1}b_{1" + (j + 1) + "} + a_{" + (i + 1) + "2}b_{2" + (j + 1) + "} = " + A[i][0] + "\\cdot(" + B[0][j] + ") + (" + A[i][1] + ")\\cdot(" + B[1][j] + ") = " + v)}. (Lembra: a ordem importa, ${M("AB \\neq BA")} em geral.)`,
      });
  }
  function g3d(r) {
    let a, b, c, d, D;
    do { a = r.int(-3, 5); b = r.int(-3, 5); c = r.int(-3, 5); d = r.int(-3, 5); D = det2(a, b, c, d); } while (D === 0);
    const i = r.int(0, 1), j = r.int(0, 1);
    const adj = [[d, -b], [-c, a]];
    const v = adj[i][j] / D;
    return num(3, "g3d",
      `Seja ${M("A = " + mat([[a, b], [c, d]]))}. Qual é o elemento da linha ${i + 1}, coluna ${j + 1}, de ${M("A^{-1}")}? (Decimal com três casas, ou fração.)`,
      v, {
        tol: 0.005, p: { a, b, c, d, i, j },
        expl: `${M("\\det A = " + D)} e ${M("A^{-1} = \\dfrac{1}{" + D + "}" + mat([[d, -b], [-c, a]]))}. O elemento pedido é ${M("\\dfrac{" + adj[i][j] + "}{" + D + "} \\approx " + mf(Math.round(v * 1000) / 1000))}.`,
      });
  }
  function g3e(r) {
    let A, D, x;
    do {
      A = [0, 1, 2].map(() => [0, 1, 2].map(() => r.int(-2, 3)));
      D = det3(A);
    } while (D === 0 || Math.abs(D) > 12);
    x = [r.int(-2, 4), r.int(-2, 4), r.int(-2, 4)];
    const bb = A.map((row) => row[0] * x[0] + row[1] * x[1] + row[2] * x[2]);
    const k = r.int(0, 2);
    const Ak = A.map((row, ri) => row.map((v, ci) => (ci === k ? bb[ri] : v)));
    const Dk = det3(Ak);
    const nomes = ["x_1", "x_2", "x_3"];
    return num(3, "g3e",
      `Resolve ${M("A\\mathbf{x} = \\mathbf{b}")} com ${M("A = " + mat(A) + ",\\; \\mathbf{b} = " + mat(bb.map((v) => [v])))}. Qual é o valor de ${M(nomes[k])}? (Podes usar a regra de Cramer.)`,
      x[k], {
        p: { A, bb, k },
        expl: `${M("D = \\det A = " + D)}. Substituindo a coluna ${k + 1} por ${M("\\mathbf{b}")}, ${M("D_" + (k + 1) + " = " + Dk)}. Então ${M(nomes[k] + " = D_" + (k + 1) + "/D = " + Dk + "/" + D + " = " + x[k])}.`,
      });
  }
  function g3f(r) {
    const p = [0, 1, 2].map(() => r.int(2, 12) * 5), q = [0, 1, 2].map(() => r.int(1, 20));
    const R = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    return num(3, "g3f",
      `Uma mercearia vende três bens aos preços ${M("\\mathbf{p} = (" + p.join(",\\;") + ")")} (CVE por unidade) nas quantidades ${M("\\mathbf{q} = (" + q.join(",\\;") + ")")}. Calcula a receita como produto interno ${M("\\mathbf{p}\\cdot\\mathbf{q}")}.`,
      R, {
        p: { p, q },
        expl: `${M("\\mathbf{p}\\cdot\\mathbf{q} = " + p[0] + "\\cdot " + q[0] + " + " + p[1] + "\\cdot " + q[1] + " + " + p[2] + "\\cdot " + q[2] + " = " + R)} CVE.`,
      });
  }
  function g3g(r) {
    const sing = r.chance(0.5);
    let a, b, c, d;
    if (sing) {
      a = r.int(1, 4); b = r.int(1, 4); const k = r.pick([2, 3, -1, -2]); c = k * a; d = k * b;
    } else {
      do { a = r.int(1, 5); b = r.int(-3, 5); c = r.int(-3, 5); d = r.int(1, 5); } while (det2(a, b, c, d) === 0);
    }
    const D = det2(a, b, c, d);
    const b1 = r.int(1, 9), b2 = r.int(1, 9);
    const ops = sing ? [
      { t: "O sistema não tem solução única, porque " + M("\\det A = 0"), ok: true },
      { t: "O sistema tem solução única, porque " + M("A") + " não tem entradas nulas", ok: false },
      { t: "A matriz " + M("A") + " é invertível", ok: false },
      { t: "O sistema tem exatamente duas soluções", ok: false },
    ] : [
      { t: "O sistema tem solução única, porque " + M("\\det A \\neq 0"), ok: true },
      { t: "O sistema não tem solução, porque " + M("\\det A \\neq 0"), ok: false },
      { t: "A matriz " + M("A") + " não é invertível", ok: false },
      { t: "O sistema tem infinitas soluções", ok: false },
    ];
    return esc(r, 3, "g3g",
      `Considera o sistema ${M("A\\mathbf{x} = \\mathbf{b}")} com ${M("A = " + mat([[a, b], [c, d]]) + ",\\; \\mathbf{b} = " + mat([[b1], [b2]]))}. Qual das afirmações é verdadeira?`,
      ops,
      `${M("\\det A = " + a + "\\cdot(" + d + ") - (" + b + ")\\cdot(" + c + ") = " + D)}. ${sing ? "Como o determinante é nulo, a matriz não é invertível e o sistema não tem solução única (a segunda linha é um múltiplo da primeira: as retas são paralelas ou coincidentes)." : "Como o determinante é diferente de zero, a matriz é invertível e o sistema tem uma só solução, " + M("\\mathbf{x} = A^{-1}\\mathbf{b}") + "."}`,
      { a, b, c, d, sing });
  }

  /* =================================================================== AULA 4 */
  function g4a(r) {
    const a = r.int(2, 6);
    return num(4, "g4a",
      `Calcula ${M("\\displaystyle\\lim_{x\\to " + a * a + "}\\dfrac{\\sqrt{x} - " + a + "}{x - " + a * a + "}")}. (Fração ou decimal com três casas.)`,
      1 / (2 * a), {
        tol: 0.001, p: { a },
        expl: `Há uma indeterminação ${M("0/0")}. Como ${M("x - " + a * a + " = (\\sqrt{x}-" + a + ")(\\sqrt{x}+" + a + ")")}, simplifica-se: o limite é ${M("\\lim \\dfrac{1}{\\sqrt{x}+" + a + "} = \\dfrac{1}{" + a + "+" + a + "} = \\dfrac{1}{" + 2 * a + "}")}.`,
      });
  }
  function g4b(r) {
    const c = r.pick([1, 2, 4, 5]), a = r.int(1, 9), b = r.int(-5, 5), e = r.int(-5, 5), d = r.int(1, 9);
    return num(4, "g4b",
      `Calcula ${M("\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{" + poly([a, b, e], "x") + "}{" + poly([c, 0, d], "x") + "}")}. (Fração ou decimal.)`,
      a / c, {
        tol: 0.005, p: { a, b, e, c, d },
        expl: `Dividindo o numerador e o denominador por ${M("x^2")} (a maior potência), os termos com ${M("1/x")} e ${M("1/x^2")} tendem para 0 e o limite é o quociente dos coeficientes de maior grau: ${M("\\dfrac{" + a + "}{" + c + "} = " + mf(Math.round((a / c) * 10000) / 10000))}.`,
      });
  }
  function tarifa(r) {
    if (r.chance(0.5)) return { u: "kWh", bem: "eletricidade", p1: r.pick([20, 25, 30]), dp: r.pick([5, 10]), L: r.pick([40, 60, 80, 100]) };
    return { u: "m³", bem: "água", p1: r.pick([150, 200, 250]), dp: r.pick([50, 100, 150]), L: r.pick([8, 10, 12, 15]) };
  }
  function g4c(r) {
    const t = tarifa(r), p2 = t.p1 + t.dp;
    return num(4, "g4c",
      `Uma tarifa de ${t.bem} cobra ${t.p1} CVE por ${t.u} até ${t.L} ${t.u}; só o consumo acima de ${t.L} ${t.u} paga ${p2} CVE por ${t.u}. A fatura é ${M("T(x) = " + t.p1 + "x")} se ${M("0 \\le x \\le " + t.L)} e ${M("T(x) = A + " + p2 + "(x - " + t.L + ")")} se ${M("x > " + t.L)}. Qual deve ser o valor de ${M("A")} para que ${M("T")} seja contínua em ${M("x = " + t.L)}?`,
      t.p1 * t.L, {
        p: { p1: t.p1, p2, L: t.L },
        expl: `À esquerda, ${M("\\lim_{x\\to " + t.L + "^-}T = " + t.p1 + "\\cdot " + t.L + " = " + t.p1 * t.L)}; à direita, ${M("\\lim_{x\\to " + t.L + "^+}T = A")}. Continuidade exige ${M("A = " + t.p1 * t.L)}.`,
      });
  }
  function g4d(r) {
    const a = r.int(0, 3), bb = a + r.int(2, 5), fa = r.int(-6, 2), fb = fa + r.int(4, 12);
    const dentro = r.chance(0.5);
    const k = dentro ? r.int(fa + 1, fb - 1) : (r.chance(0.5) ? fb + r.int(1, 4) : fa - r.int(1, 4));
    const ops = [
      { t: "Sim: pelo teorema de Bolzano-Cauchy, existe pelo menos um " + M("c") + " nessas condições", ok: dentro },
      { t: "Não se pode garantir: " + M("k") + " não está entre " + M("f(a)") + " e " + M("f(b)") + ", e o teorema não se aplica", ok: !dentro },
      { t: "Não: só se " + M("f") + " fosse derivável em " + M("[a,b]"), ok: false },
    ];
    return esc(r, 4, "g4d",
      `A função ${M("f")} é contínua em ${M("[" + a + ", " + bb + "]")}, com ${M("f(" + a + ") = " + fa)} e ${M("f(" + bb + ") = " + fb)}. Pode afirmar-se que existe ${M("c \\in ]" + a + ", " + bb + "[")} com ${M("f(c) = " + k)}?`,
      ops,
      dentro
        ? `${M(String(k))} está entre ${M(String(fa))} e ${M(String(fb))} e ${M("f")} é contínua, logo o teorema dos valores intermédios (Bolzano-Cauchy) garante pelo menos um ${M("c")}. Não é preciso que ${M("f")} seja derivável.`
        : `${M(String(k))} não está entre ${M(String(fa))} e ${M(String(fb))}, por isso o teorema não permite concluir. Pode haver ou não solução: não se garante nada.`,
      { a, bb, fa, fb, k, dentro });
  }
  function g4e(r) {
    const F = r.pick([1000, 2000, 3000]), b = r.pick([300, 400, 500, 600]), c = r.int(2, 9), q0 = r.int(5, 20);
    return num(4, "g4e",
      `O custo diário de uma padaria é ${M("C(q) = " + F + " + " + b + "q + " + c + "q^2")} CVE, com ${M("q")} em centenas de pães. Calcula o custo marginal em ${M("q = " + q0)}, isto é, ${M("C'(" + q0 + ")")}.`,
      b + 2 * c * q0, {
        p: { F, b, c, q0 },
        expl: `Pela definição, ${M("\\dfrac{C(q_0+h)-C(q_0)}{h} = " + b + " + " + 2 * c * q0 + " + " + c + "h \\to " + (b + 2 * c * q0))} quando ${M("h \\to 0")}. (Pelas regras: ${M("C'(q) = " + b + " + " + 2 * c + "q")}.) Cerca de ${b + 2 * c * q0} CVE por centena adicional.`,
      });
  }
  function g4f(r) {
    const t = tarifa(r), p2 = t.p1 + t.dp;
    const ops = [
      { t: "Existe e vale " + p1txt(t.p1), ok: false },
      { t: "Existe e vale " + p1txt(p2), ok: false },
      { t: "Não existe: as derivadas laterais são " + t.p1 + " e " + p2 + ", diferentes", ok: true },
      { t: "Não existe, porque " + M("T") + " é descontínua em " + M("x = " + t.L), ok: false },
    ];
    function p1txt(v) { return M(String(v)); }
    return esc(r, 4, "g4f",
      `Uma tarifa de ${t.bem} (contínua) é ${M("T(x) = " + t.p1 + "x")} se ${M("0 \\le x \\le " + t.L)} e ${M("T(x) = " + t.p1 * t.L + " + " + p2 + "(x - " + t.L + ")")} se ${M("x > " + t.L)}. A derivada ${M("T'(" + t.L + ")")}:`,
      ops,
      `À esquerda de ${t.L} a taxa de variação é ${t.p1}; à direita é ${p2}. Como ${M("T'(" + t.L + "^-) = " + t.p1 + " \\neq " + p2 + " = T'(" + t.L + "^+)")}, a derivada não existe: o gráfico tem um bico. ${M("T")} é contínua (a fatura não salta), mas não derivável (o preço marginal salta).`,
      { p1: t.p1, p2, L: t.L });
  }
  function g4g(r) {
    const F = r.pick([1000, 2000, 3000]), b = r.pick([300, 400, 500, 600]), c = r.int(2, 9), q0 = r.int(5, 20);
    const C0 = F + b * q0 + c * q0 * q0, d = b + 2 * c * q0;
    return num(4, "g4g",
      `Com ${M("C(q) = " + F + " + " + b + "q + " + c + "q^2")}, usa a reta tangente em ${M("q = " + q0)} para estimar o custo em ${M("q = " + (q0 + 1))}.`,
      C0 + d, {
        p: { F, b, c, q0 },
        expl: `${M("C(" + q0 + ") = " + C0)} e ${M("C'(" + q0 + ") = " + d)}. A tangente é ${M("y = " + C0 + " + " + d + "(q - " + q0 + ")")}, que em ${M("q = " + (q0 + 1))} dá ${M(String(C0 + d))}. O valor exato é ${M(String(C0 + d + c))}: o erro de ${c} deve-se a a curva estar acima da tangente (o custo marginal cresce).`,
      });
  }

  /* =================================================================== AULA 5 */
  function g5a(r) {
    const a = r.int(1, 5), b = r.pick([-3, -2, -1, 1, 2, 3]), x0 = r.int(1, 4);
    const v = 2 * x0 * (x0 - b) + (x0 * x0 + a);
    return num(5, "g5a",
      `Calcula ${M("f'(" + x0 + ")")} para ${M("f(x) = (" + poly([1, 0, a], "x") + ")(x" + sg(-b) + ")")}.`,
      v, {
        p: { a, b, x0 },
        expl: `Regra do produto: ${M("f'(x) = 2x(x" + sg(-b) + ") + (" + poly([1, 0, a], "x") + ")\\cdot 1")}. Em ${M("x = " + x0)}: ${M("2\\cdot " + x0 + "\\cdot(" + (x0 - b) + ") + " + (x0 * x0 + a) + " = " + v)}.`,
      });
  }
  function g5b(r) {
    const a = r.int(1, 5), x0 = r.int(1, 4);
    return num(5, "g5b",
      `Calcula ${M("f'(" + x0 + ")")} para ${M("f(x) = \\dfrac{x}{x + " + a + "}")}. (Fração ou decimal com três casas.)`,
      a / ((x0 + a) * (x0 + a)), {
        tol: 0.001, p: { a, x0 },
        expl: `Regra do quociente: ${M("f'(x) = \\dfrac{1\\cdot(x+" + a + ") - x\\cdot 1}{(x+" + a + ")^2} = \\dfrac{" + a + "}{(x+" + a + ")^2}")}. Em ${M("x = " + x0)}: ${M("\\dfrac{" + a + "}{" + (x0 + a) * (x0 + a) + "}")}.`,
      });
  }
  function g5c(r) {
    const a = r.int(1, 4), b = r.int(-2, 3), n = r.int(3, 5), x0 = r.int(1, 2);
    const base = a * x0 + b;
    return num(5, "g5c",
      `Calcula ${M("f'(" + x0 + ")")} para ${M("f(x) = (" + poly([a, b], "x") + ")^{" + n + "}")}.`,
      n * a * Math.pow(base, n - 1), {
        p: { a, b, n, x0 },
        expl: `Regra da cadeia: ${M("f'(x) = " + n + "(" + poly([a, b], "x") + ")^{" + (n - 1) + "}\\cdot " + a)} (não te esqueças da derivada de dentro). Em ${M("x = " + x0)}, a base vale ${M(String(base))} e ${M("f'(" + x0 + ") = " + n * a * Math.pow(base, n - 1))}.`,
      });
  }
  function g5d(r) {
    const a = r.int(1, 4), b = r.int(1, 6), x0 = r.int(1, 3);
    return num(5, "g5d",
      `Calcula ${M("g'(" + x0 + ")")} para ${M("g(x) = \\ln(" + poly([a, 0, b], "x") + ")")}. (Fração ou decimal com duas casas.)`,
      (2 * a * x0) / (a * x0 * x0 + b), {
        tol: 0.005, p: { a, b, x0 },
        expl: `${M("(\\ln u)' = u'/u")}, com ${M("u = " + poly([a, 0, b], "x"))}: ${M("g'(x) = \\dfrac{" + 2 * a + "x}{" + poly([a, 0, b], "x") + "}")}. Em ${M("x = " + x0)}: ${M("\\dfrac{" + 2 * a * x0 + "}{" + (a * x0 * x0 + b) + "}")}.`,
      });
  }
  function g5e(r) {
    const gY = r.pick([3, 4, 5, 6]), gN = r.pick([0.5, 1, 1.2, 1.5, 2]);
    return num(5, "g5e",
      `O PIB de um país cresce ${fmt(gY)}% ao ano e a população ${fmt(gN)}% ao ano. A que taxa cresce o PIB per capita? (Em %, aproximação logarítmica.)`,
      gY - gN, {
        tol: 0.01, p: { gY, gN },
        expl: `${M("y = Y/N \\Rightarrow \\ln y = \\ln Y - \\ln N")}. Derivando, ${M("g_y = g_Y - g_N = " + gY + " - " + mf(gN) + " = " + mf(gY - gN) + "\\%")}. Num quociente as taxas subtraem-se (num produto somam-se).`,
      });
  }
  function g5f(r) {
    const F = r.pick([1000, 2000, 3000]), c = r.int(3, 5), q0 = r.pick([10, 20, 25]);
    const v = c - F / (q0 * q0);
    return num(5, "g5f",
      `Uma padaria tem ${M("C(q) = " + F + " + 500q + " + c + "q^2")}. Calcula ${M("CMe'(" + q0 + ")")}, a variação do custo médio ${M("CMe(q) = C(q)/q")} em ${M("q = " + q0)}. (Diz também se o custo médio está a subir ou a descer.)`,
      v, {
        tol: 0.01, p: { F, c, q0 },
        expl: `${M("CMe(q) = \\dfrac{" + F + "}{q} + 500 + " + c + "q")}, logo ${M("CMe'(q) = -\\dfrac{" + F + "}{q^2} + " + c)}. Em ${M("q = " + q0)}: ${M("-" + mf(F / (q0 * q0)) + " + " + c + " = " + mf(Math.round(v * 100) / 100))}, ${v < 0 ? "negativo: o custo médio está a descer (o marginal está abaixo do médio)" : v > 0 ? "positivo: o custo médio está a subir (o marginal está acima do médio)" : "nulo: é o mínimo do custo médio (marginal igual ao médio)"}.`,
      });
  }
  function g5g(r) {
    let a, b;
    do { a = r.pick([100, 120, 160, 200, 240, 400]); b = r.pick([2, 4, 5, 8]); } while (a % (2 * b) !== 0);
    return num(5, "g5g",
      `A procura de um bem é ${M("Q = " + a + " - " + b + "P")}. Para que preço a elasticidade-preço da procura é ${M("-1")} (e a receita é máxima)?`,
      a / (2 * b), {
        p: { a, b },
        expl: `${M("\\varepsilon = Q'(P)\\dfrac{P}{Q} = \\dfrac{-" + b + "P}{" + a + " - " + b + "P}")}. Igualando a ${M("-1")}: ${M(b + "P = " + a + " - " + b + "P \\iff P = " + a + "/" + 2 * b + " = " + a / (2 * b))}. Aí ${M("R'(P) = Q(1+\\varepsilon) = 0")}.`,
      });
  }
  function g5h(r) {
    const e = r.pick([-0.4, -0.6, -0.8, -1, -1.5, -2, -3]);
    const ops = [
      { t: "Aumenta", ok: e > -1 },
      { t: "Diminui", ok: e < -1 },
      { t: "Não varia (é o máximo da receita)", ok: e === -1 },
    ];
    return esc(r, 5, "g5h",
      `A elasticidade-preço da procura de um bem, no preço atual, é ${M("\\varepsilon = " + mf(e))}. Se o preço subir ligeiramente, a receita dos vendedores:`,
      ops,
      `${M("R'(P) = Q(1 + \\varepsilon)")}. Com ${M("\\varepsilon = " + mf(e))}, ${M("1 + \\varepsilon = " + mf(Math.round((1 + e) * 100) / 100))}, ${e > -1 ? "positivo (procura inelástica): subir o preço aumenta a receita" : e < -1 ? "negativo (procura elástica): subir o preço diminui a receita" : "nulo: a receita não varia para pequenas alterações (é máxima)"}.`,
      { e });
  }
  function g5i(r) {
    const x0 = r.pick([25, 49, 64, 81, 100, 121, 144]), dx = r.pick([1, 2]);
    const s = Math.sqrt(x0);
    return num(5, "g5i",
      `Usa o diferencial de ${M("f(x) = \\sqrt{x}")} em ${M("x = " + x0)} para estimar ${M("\\sqrt{" + (x0 + dx) + "}")}. (Três casas decimais.)`,
      s + dx / (2 * s), {
        tol: 0.005, p: { x0, dx },
        expl: `${M("f'(x) = \\dfrac{1}{2\\sqrt{x}}")}, logo ${M("f'(" + x0 + ") = \\dfrac{1}{" + 2 * s + "}")} e ${M("dy = f'(" + x0 + ")\\,dx = " + dx + "/" + 2 * s + " \\approx " + mf(Math.round((dx / (2 * s)) * 10000) / 10000))}. Então ${M("\\sqrt{" + (x0 + dx) + "} \\approx " + s + " + " + mf(Math.round((dx / (2 * s)) * 10000) / 10000) + " = " + mf(Math.round((s + dx / (2 * s)) * 10000) / 10000))}.`,
      });
  }
  function g5j(r) {
    let a, b, q0, v;
    do { a = r.pick([100, 120, 150, 200]); b = r.pick([0.5, 1, 2]); q0 = r.int(5, 40); v = a - 2 * b * q0; } while (v <= 0);
    return num(5, "g5j",
      `Um monopolista local enfrenta a procura ${M("p = " + a + " - " + mf(b) + "q")}. Calcula a receita marginal em ${M("q = " + q0)}.`,
      v, {
        tol: 0.01, p: { a, b, q0 },
        expl: `${M("R(q) = pq = " + a + "q - " + mf(b) + "q^2")}, logo ${M("R'(q) = " + a + " - " + mf(2 * b) + "q")}. Em ${M("q = " + q0)}: ${M("R'(" + q0 + ") = " + mf(v))}, abaixo do preço ${M("p = " + mf(a - b * q0))}: para vender mais uma unidade é preciso baixar o preço de todas.`,
      });
  }

  const GER = {
    1: [g1a, g1b, g1c, g1d, g1e, g1f, g1g],
    2: [g2a, g2b, g2c, g2d, g2e, g2f],
    3: [g3a, g3b, g3c, g3d, g3e, g3f, g3g],
    4: [g4a, g4b, g4c, g4d, g4e, g4f, g4g],
    5: [g5a, g5b, g5c, g5d, g5e, g5f, g5g, g5h, g5i, g5j],
  };
  const G = {};
  Object.keys(GER).forEach((k) => GER[k].forEach((g) => { G[g.name] = g; }));

  window.__treino = { G, GER, Rng, parseNum, fmt };

  /* ======================================================== interface */
  const root = document.getElementById("treino");
  if (!root) return;

  const TITULOS = { 1: "Pré-requisitos", 2: "Modelos de equilíbrio", 3: "Matrizes e determinantes", 4: "Limites, continuidade e derivada", 5: "Regras de derivação e elasticidade" };
  let seed, qs;

  function novaSemente() { return Math.floor(Math.random() * 900000) + 100000; }
  function lerSemente() {
    const m = /[#&]v=(\d+)/.exec(location.hash);
    return m ? parseInt(m[1], 10) : null;
  }
  function montar(sd, aulas, porAula) {
    const r = Rng(sd);
    const out = [];
    aulas.forEach((a) => {
      r.shuffle(GER[a]).slice(0, porAula).forEach((g) => out.push(g(r)));
    });
    return out;
  }
  function typeset(tent) {
    tent = tent || 0;
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([root]).catch(() => {});
    } else if (tent < 40) {
      setTimeout(() => typeset(tent + 1), 250);
    }
  }
  function respostaTexto(q) {
    return q.tipo === "num" ? "<strong>" + fmt(q.resp) + "</strong>" : q.opcoes[q.certa];
  }

  function desenhar() {
    const aulaSel = parseInt(document.getElementById("t-aulas").value, 10);
    const porAula = parseInt(document.getElementById("t-n").value, 10);
    const aulas = aulaSel === 0 ? [1, 2, 3, 4, 5] : [aulaSel];
    qs = montar(seed, aulas, porAula);
    const lista = document.getElementById("t-lista");
    let html = "", ult = 0;
    qs.forEach((q, i) => {
      if (q.aula !== ult) { ult = q.aula; html += `<h2 class="treino-aula">Aula ${q.aula}: ${TITULOS[q.aula]}</h2>`; }
      html += `<div class="treino-q" id="q${i}">
        <p class="treino-enun arithmatex"><strong>Questão ${i + 1}.</strong> ${q.html}</p>`;
      if (q.tipo === "num") {
        html += `<p><input type="text" inputmode="decimal" autocomplete="off" class="treino-in" id="in${i}" placeholder="a tua resposta" aria-label="Resposta da questão ${i + 1}"> ${q.dica ? `<span class="treino-dica">${q.dica}</span>` : ""}</p>`;
      } else {
        html += `<div class="treino-ops">` + q.opcoes.map((o, k) => `<label class="treino-op"><input type="radio" name="op${i}" value="${k}"> <span class="arithmatex">${o}</span></label>`).join("") + `</div>`;
      }
      html += `<p><button type="button" class="md-button md-button--primary treino-bt" data-v="${i}">Verificar</button>
        <button type="button" class="md-button treino-bt" data-r="${i}">Ver resolução</button></p>
        <p class="treino-fb" id="fb${i}" role="status"></p>
        <div class="treino-expl" id="ex${i}" hidden><p class="arithmatex"><strong>Resposta:</strong> ${respostaTexto(q)}</p><p class="arithmatex">${q.expl}</p></div>
      </div>`;
    });
    lista.innerHTML = html;
    document.getElementById("t-versao").textContent = "Versão " + seed;
    placar();
    typeset();
  }

  function placar() {
    const n = qs.filter((q) => q.ok).length;
    document.getElementById("t-placar").innerHTML = `<strong>Pontuação:</strong> ${n} de ${qs.length} corretas` + (n === qs.length && qs.length ? " 🎉" : "");
  }

  function verificar(i) {
    const q = qs[i], fb = document.getElementById("fb" + i), card = document.getElementById("q" + i);
    let ok = false;
    if (q.tipo === "num") {
      const v = parseNum(document.getElementById("in" + i).value);
      if (v === null) { fb.className = "treino-fb"; fb.textContent = "Escreve um número (podes usar vírgula, ponto ou fração, como 7/2)."; return; }
      ok = Math.abs(v - q.resp) <= q.tol + 1e-9;
    } else {
      const sel = document.querySelector(`input[name="op${i}"]:checked`);
      if (!sel) { fb.className = "treino-fb"; fb.textContent = "Escolhe uma opção."; return; }
      ok = parseInt(sel.value, 10) === q.certa;
    }
    if (ok) q.ok = true;
    fb.className = "treino-fb " + (ok ? "ok" : "no");
    fb.textContent = ok ? "✔ Correto!" : "✘ Ainda não. Tenta outra vez ou vê a resolução.";
    card.classList.toggle("ok", !!q.ok);
    card.classList.toggle("no", !ok && !q.ok);
    placar();
  }

  function montarUI() {
    root.innerHTML = `
      <div class="treino-controles">
        <label>Aulas <select id="t-aulas"><option value="0">1 a 5</option><option value="1">Aula 1</option><option value="2">Aula 2</option><option value="3">Aula 3</option><option value="4">Aula 4</option><option value="5">Aula 5</option></select></label>
        <label>Questões por aula <select id="t-n"><option value="3">3</option><option value="4" selected>4</option><option value="6">6</option></select></label>
        <button type="button" class="md-button md-button--primary" id="t-nova">Nova versão</button>
        <span class="treino-versao" id="t-versao"></span>
      </div>
      <p class="treino-placar" id="t-placar"></p>
      <div id="t-lista"></div>
      <noscript>Esta página precisa de JavaScript.</noscript>`;
    document.getElementById("t-aulas").addEventListener("change", desenhar);
    document.getElementById("t-n").addEventListener("change", desenhar);
    document.getElementById("t-nova").addEventListener("click", () => {
      seed = novaSemente();
      history.replaceState(null, "", "#v=" + seed);
      desenhar();
      window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    });
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v],button[data-r]");
      if (!b) return;
      if (b.dataset.v !== undefined) verificar(parseInt(b.dataset.v, 10));
      if (b.dataset.r !== undefined) {
        const ex = document.getElementById("ex" + b.dataset.r);
        ex.hidden = !ex.hidden;
        b.textContent = ex.hidden ? "Ver resolução" : "Esconder resolução";
      }
    });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.classList && e.target.classList.contains("treino-in")) {
        e.preventDefault();
        verificar(parseInt(e.target.id.slice(2), 10));
      }
    });
    seed = lerSemente() || novaSemente();
    history.replaceState(null, "", "#v=" + seed);
    desenhar();
  }
  montarUI();
})();
