"""Macros do site: os cartões de materiais e a tabela das aulas montam-se sozinhos
a partir dos PDFs que existem em cada pasta de aula (docs/aulas/aula-NN/)."""
from pathlib import Path

import yaml

# nome do ficheiro, ícone, título, descrição, rótulo curto
DOCUMENTOS = [
    ("apontamento.pdf", "material-file-document-outline", "Apontamento da aula",
     "Texto completo, com exemplos resolvidos passo a passo e exercícios.", "Apontamento"),
    ("ficha.pdf", "material-pencil-box-outline", "Ficha de exercícios",
     "Exercícios para resolver em casa, sobre os temas da aula.", "Ficha"),
    ("slides.pdf", "material-presentation", "Apresentação da aula",
     "Slides (versão sem pausas), para rever e imprimir.", "Slides"),
    ("resolucoes.pdf", "material-check-all", "Resolução da ficha",
     "Resolução dos exercícios da ficha.", "Resoluções"),
]


def _tamanho(caminho):
    b = Path(caminho).stat().st_size
    mb = b / 1_000_000
    return (f"{mb:.1f}".replace(".", ",") + " MB") if mb >= 1 else f"{round(b / 1000)} kB"


def _meta(md_path):
    texto = Path(md_path).read_text(encoding="utf-8")
    if texto.startswith("---"):
        partes = texto.split("---", 2)
        if len(partes) >= 3:
            return yaml.safe_load(partes[1]) or {}
    return {}


def define_env(env):
    docs = Path(env.conf["docs_dir"])

    @env.macro
    def cabecalho_aula():
        m = env.page.meta
        partes = []
        if m.get("bloco"):
            partes.append(f"**Bloco:** {m['bloco']}")
        if m.get("estado"):
            partes.append(f"**Estado:** {m['estado']}")
        if m.get("data"):
            partes.append(f"**Data:** {m['data']}")
        return " · ".join(partes)

    @env.macro
    def materiais():
        pasta = Path(env.page.file.abs_src_path).parent
        presentes = [d for d in DOCUMENTOS if (pasta / d[0]).exists()]
        if not presentes:
            return '!!! info "Materiais"\n    Os materiais desta aula serão publicados aqui.\n'
        linhas = ['<div class="grid cards" markdown>', ""]
        for nome, icone, titulo, descr, _ in presentes:
            linhas += [
                f"-   :{icone}: **{titulo}**", "",
                "    ---", "",
                f"    {descr}", "",
                f"    *PDF · {_tamanho(pasta / nome)}*", "",
                f'    [:material-eye: Abrir]({nome}){{ target="_blank" }}',
                f"    · [:material-download: Descarregar]({nome}){{ download }}", "",
            ]
        linhas.append("</div>")
        return "\n".join(linhas)

    @env.macro
    def tabela_aulas():
        linhas = ["| Aula | Tema | Bloco | Estado | Materiais |", "|---|---|---|---|---|"]
        for pasta in sorted((docs / "aulas").glob("aula-*")):
            md = pasta / "index.md"
            if not md.exists():
                continue
            meta = _meta(md)
            numero = int(pasta.name.split("-")[1])
            pres = [d[4] for d in DOCUMENTOS if (pasta / d[0]).exists()]
            estado = meta.get('estado', '')
            # Badges com classes CSS
            if estado == "Lecionada":
                estado_html = f'<span class="estado-lecionada">●</span> {estado}'
            elif estado == "Materiais disponíveis":
                estado_html = f'<span class="estado-materiais">●</span> {estado}'
            else:
                estado_html = f'<span class="estado-prevista">●</span> {estado}'
            linhas.append(
                f"| [Aula {numero}]({pasta.name}/index.md) | {meta.get('tema', '')} | "
                f"{meta.get('bloco', '')} | {estado_html} | "
                f"{' · '.join(pres) if pres else '—'} |"
            )
        return "\n".join(linhas)

    @env.macro
    def nav_aulas():
        """Navegação anterior / próxima aula."""
        m = env.page.meta
        numero = m.get("numero")
        if not numero:
            return ""
        try:
            numero = int(numero)
        except (TypeError, ValueError):
            return ""

        pasta_atual = Path(env.page.file.abs_src_path).parent
        aulas_dir = pasta_atual.parent

        prev_link = ""
        next_link = ""

        if numero > 1:
            prev_md = aulas_dir / f"aula-{numero-1:02d}" / "index.md"
            if prev_md.exists():
                meta_prev = _meta(prev_md)
                titulo = meta_prev.get("tema", f"Aula {numero-1}")
                prev_link = f'<a class="prev" href="../aula-{numero-1:02d}/index.html">← Aula {numero-1}: {titulo}</a>'

        if numero < 12:
            next_md = aulas_dir / f"aula-{numero+1:02d}" / "index.md"
            if next_md.exists():
                meta_next = _meta(next_md)
                titulo = meta_next.get("tema", f"Aula {numero+1}")
                next_link = f'<a class="next" href="../aula-{numero+1:02d}/index.html">Aula {numero+1}: {titulo} →</a>'

        if not prev_link and not next_link:
            return ""

        return f'''
<div class="nav-aulas">
{prev_link}
{next_link}
</div>
'''

    @env.macro
    def proxima_aula():
        """Devolve a próxima aula ainda não lecionada (ou a última se todas estiverem)."""
        for pasta in sorted((docs / "aulas").glob("aula-*")):
            md = pasta / "index.md"
            if not md.exists():
                continue
            meta = _meta(md)
            estado = meta.get("estado", "")
            if estado != "Lecionada":
                numero = int(pasta.name.split("-")[1])
                tema = meta.get("tema", "")
                return f"[Aula {numero}: {tema}](aulas/{pasta.name}/index.md)"
        # Se todas lecionadas, devolve a última
        return "[Aula 12](aulas/aula-12/index.md)"
