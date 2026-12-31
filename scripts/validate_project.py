"""
Validador de integridade do Portal LAC:
1. Sincronização exata de todos os arquivos .md com assets/js/docs-bundle.js
2. Existência de todas as imagens e links internos .md referenciados nos Markdown
3. Existência de todas as imagens referenciadas em assets/js/atlas-data.js
4. Integridade do manifest.webmanifest e existência de todos os ícones
5. Existência dos arquivos listados em APP_SHELL no sw.js
6. Sintaxe JavaScript (node --check) se Node.js estiver disponível
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []


def collect_md_paths():
    paths = []
    for folder in ("", "POPs", "Fichas"):
        target = os.path.join(ROOT, folder) if folder else ROOT
        if not os.path.isdir(target):
            continue
        for fname in sorted(os.listdir(target)):
            if fname.endswith(".md") and os.path.isfile(os.path.join(target, fname)):
                paths.append(f"{folder}/{fname}" if folder else fname)
    return paths


def check_bundle():
    bundle_file = os.path.join(ROOT, "assets", "js", "docs-bundle.js")
    if not os.path.isfile(bundle_file):
        errors.append("assets/js/docs-bundle.js não encontrado.")
        return
    raw = open(bundle_file, "r", encoding="utf-8").read()
    m = re.search(r"window\.LAC_DOCS_BUNDLE\s*=\s*(\[.*\]);\s*$", raw, flags=re.S)
    if not m:
        errors.append("Formato inválido em assets/js/docs-bundle.js.")
        return
    bundle_docs = json.loads(m.group(1))
    disk_paths = set(collect_md_paths())
    bundle_paths = {d["path"] for d in bundle_docs}
    if disk_paths != bundle_paths:
        missing = sorted(disk_paths - bundle_paths)
        extra = sorted(bundle_paths - disk_paths)
        errors.append(f"Bundle dessincronizado! Faltando: {missing} | Extras: {extra}")
    else:
        print(f"[OK] Bundle sincronizado: {len(bundle_docs)} documentos Markdown.")

    for d in bundle_docs:
        disk_content = open(os.path.join(ROOT, d["path"]), "r", encoding="utf-8").read()
        if d["content"] != disk_content:
            errors.append(f"Conteúdo divergente no bundle para {d['path']}")


def check_md_links():
    md_paths = collect_md_paths()
    all_set = set(md_paths)
    count_refs = 0
    for rel in md_paths:
        txt = open(os.path.join(ROOT, rel), "r", encoding="utf-8").read()
        for m in re.finditer(r"(!?)\[[^\]]*\]\(([^)]+)\)", txt):
            is_img = m.group(1) == "!"
            url = m.group(2).strip().split("#")[0]
            if not url or url.startswith(("http://", "https://", "mailto:", "data:")):
                continue
            count_refs += 1
            if is_img:
                # Portal renderiza a partir da raiz do projeto (index.html)
                norm_root = os.path.normpath(os.path.join(ROOT, url))
                if not os.path.isfile(norm_root):
                    errors.append(f"Imagem ausente em {rel}: {url}")
            else:
                norm_root = os.path.normpath(url.lstrip("./"))
                norm_rel = os.path.relpath(
                    os.path.normpath(os.path.join(ROOT, os.path.dirname(rel), url)),
                    ROOT,
                ).replace("\\", "/")
                if norm_root not in all_set and norm_rel not in all_set:
                    full_check = os.path.join(ROOT, norm_rel)
                    if not os.path.exists(full_check):
                        errors.append(f"Link interno quebrado em {rel}: {url}")
    print(f"[OK] Verificados {count_refs} links e imagens nos arquivos Markdown.")


def check_atlas_images():
    atlas_file = os.path.join(ROOT, "assets", "js", "atlas-data.js")
    raw = open(atlas_file, "r", encoding="utf-8").read()
    photos = re.findall(r'photo\s*:\s*["\']([^"\']+)["\']', raw)
    for p in photos:
        if not os.path.isfile(os.path.join(ROOT, p)):
            errors.append(f"Foto ausente referenciada em atlas-data.js: {p}")
    print(f"[OK] Verificadas {len(photos)} fotos referenciadas em atlas-data.js.")


def check_manifest():
    mf_path = os.path.join(ROOT, "manifest.webmanifest")
    data = json.load(open(mf_path, "r", encoding="utf-8"))
    icons = data.get("icons", [])
    if not icons:
        errors.append("manifest.webmanifest não declara ícones.")
    for ic in icons:
        src = ic.get("src", "")
        if not os.path.isfile(os.path.join(ROOT, src)):
            errors.append(f"Ícone ausente no manifest.webmanifest: {src}")
    print(f"[OK] manifest.webmanifest válido ({len(icons)} ícones encontrados).")


def check_sw_shell():
    sw_path = os.path.join(ROOT, "sw.js")
    raw = open(sw_path, "r", encoding="utf-8").read()
    m = re.search(r"APP_SHELL\s*=\s*\[(.*?)\];", raw, flags=re.S)
    if not m:
        errors.append("APP_SHELL não encontrado em sw.js.")
        return
    entries = re.findall(r'["\']([^"\']+)["\']', m.group(1))
    for entry in entries:
        if entry == "./":
            continue
        rel = entry.lstrip("./")
        if not os.path.isfile(os.path.join(ROOT, rel)):
            errors.append(f"Arquivo ausente listado em sw.js APP_SHELL: {entry}")
    print(f"[OK] sw.js APP_SHELL verificado ({len(entries)} entradas).")


def check_js_syntax():
    node = shutil.which("node")
    if not node:
        print("[AVISO] node não encontrado; pulando verificação de sintaxe JS.")
        return
    targets = [
        "assets/js/app.js",
        "assets/js/atlas-data.js",
        "assets/js/study-content.js",
        "assets/js/docs-bundle.js",
        "sw.js",
    ]
    for t in targets:
        full = os.path.join(ROOT, t)
        res = subprocess.run([node, "--check", full], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"Erro de sintaxe JS em {t}:\n{res.stderr}")
    print(f"[OK] Sintaxe JS validada via node --check ({len(targets)} arquivos).")


def check_webp_companions():
    jpgs = []
    for dirpath, _, filenames in os.walk(os.path.join(ROOT, "assets")):
        for fname in filenames:
            if fname.lower().endswith(".jpg"):
                jpgs.append(os.path.join(dirpath, fname))
    missing = []
    for jpg in sorted(jpgs):
        webp = os.path.splitext(jpg)[0] + ".webp"
        if not os.path.isfile(webp):
            missing.append(os.path.relpath(jpg, ROOT))
    if missing:
        errors.append(f"Arquivos WebP ausentes para {len(missing)} JPG(s): {missing[:10]}")
    else:
        print(f"[OK] Pares WebP verificados: {len(jpgs)} imagens JPG com versão .webp.")


def main():
    check_bundle()
    check_md_links()
    check_atlas_images()
    check_webp_companions()
    check_manifest()
    check_sw_shell()
    check_js_syntax()
    if errors:
        print("\nERROS ENCONTRADOS:", file=sys.stderr)
        for e in errors:
            print(f" - {e}", file=sys.stderr)
        sys.exit(1)
    print("\nTodas as validações passaram com sucesso!")


if __name__ == "__main__":
    main()
