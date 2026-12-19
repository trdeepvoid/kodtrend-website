from datetime import datetime, timezone
from pathlib import Path
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
UPLOAD_DIR = ROOT / "referanslar"
ALLOWED = {".jpg", ".jpeg", ".png", ".webp", ".gif"}

def committed_at(path: Path) -> int:
    result = subprocess.run(
        ["git", "log", "-1", "--format=%ct", "--", str(path.relative_to(ROOT))],
        cwd=ROOT, capture_output=True, text=True, check=False
    )
    try:
        return int(result.stdout.strip())
    except (TypeError, ValueError):
        return 0

def details(path: Path):
    slug = path.stem.lower()
    title_slug = re.sub(r"^\d{8}[-_ ]*", "", path.stem)
    title = re.sub(r"[-_]+", " ", title_slug).strip().title() or "Yeni çalışma"
    if "ella" in slug or "noa" in slug:
        category, filter_key, service = "Marka & güzellik", "marka", "Güzellik · Marka deneyimi"
    elif "ngs" in slug or "mekanik" in slug:
        category, filter_key, service = "Kurumsal web", "web", "Mekanik · Yangın güvenliği"
    elif "boss" in slug or "music" in slug:
        category, filter_key, service = "Müzik & kreatif", "kreatif", "Müzik · Kreatif"
    elif "pr" in slug or "iletisim" in slug:
        category, filter_key, service = "PR & iletişim", "kreatif", "Marka iletişimi"
    else:
        category, filter_key, service = "Yeni çalışma", "web", "Dijital proje"
    stamp = committed_at(path)
    date = datetime.fromtimestamp(stamp, timezone.utc).date().isoformat() if stamp else "1970-01-01"
    return {
        "id": "upload-" + re.sub(r"[^a-z0-9]+", "-", path.stem.lower()).strip("-"),
        "title": title,
        "category": category,
        "filter": filter_key,
        "service": service,
        "description": "Kodtrend portfolyosuna yeni eklenen çalışma.",
        "image": path.relative_to(ROOT).as_posix(),
        "date": date,
        "uploaded_at": stamp,
        "featured": True,
        "concept": False
    }

items = []
if UPLOAD_DIR.exists():
    for path in UPLOAD_DIR.iterdir():
        if path.is_file() and path.suffix.lower() in ALLOWED:
            items.append(details(path))
items.sort(key=lambda item: (item["uploaded_at"], item["id"]), reverse=True)
(ROOT / "portfolio-uploads.json").write_text(
    json.dumps(items, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)
print(f"Portfolio manifest generated: {len(items)} uploaded image(s).")
