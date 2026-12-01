"""Build an allowlisted static deployment; exclude source, backup and review files."""
from pathlib import Path
import shutil
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'site-dist'
DEST.mkdir(exist_ok=True)
for name in ['index.html', 'portfolio-v1.html', 'robots.txt', 'sitemap.xml', '.nojekyll']:
    shutil.copy2(ROOT / name, DEST / name)
for name in ['assets', 'docs']:
    shutil.copytree(ROOT / name, DEST / name, dirs_exist_ok=True)
print(f'Site packaged: {DEST}')
