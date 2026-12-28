"""
Gera assets/js/docs-bundle.js a partir dos arquivos Markdown do repositório
(Módulos de Estudo, POPs e Fichas), permitindo abertura tanto via GitHub Pages
quanto offline direto pelo arquivo index.html (file://).
"""
import os
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def collect_md(folder, group):
    items = []
    target_dir = os.path.join(ROOT, folder) if folder else ROOT
    if not os.path.exists(target_dir):
        return items
    for fname in sorted(os.listdir(target_dir)):
        if not fname.endswith('.md'):
            continue
        fpath = os.path.join(target_dir, fname)
        if not os.path.isfile(fpath):
            continue
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        first_line = content.splitlines()[0].lstrip('# ').strip() if content.strip() else fname
        rel_path = f"{folder}/{fname}" if folder else fname
        items.append({
            'id': rel_path.replace('/', '__').replace('.md', ''),
            'group': group,
            'filename': fname,
            'path': rel_path,
            'title': first_line,
            'content': content
        })
    return items

docs = []
docs.extend(collect_md('', 'modulos'))
docs.extend(collect_md('POPs', 'pops'))
docs.extend(collect_md('Fichas', 'fichas'))

out_dir = os.path.join(ROOT, 'assets', 'js')
os.makedirs(out_dir, exist_ok=True)
out_file = os.path.join(out_dir, 'docs-bundle.js')

with open(out_file, 'w', encoding='utf-8') as f:
    f.write('// Gerado automaticamente por scripts/build_bundle.py — não edite manualmente\n')
    f.write('window.LAC_DOCS_BUNDLE = ')
    json.dump(docs, f, ensure_ascii=False, indent=2)
    f.write(';\n')

print(f"Bundle gerado com sucesso: {len(docs)} documentos em {out_file}")
