"""Write the demo GPS coordinates into 1..13 JPEG images.

Run from the project root after copying images into public/camera_test_data:
    pip install Pillow
    python scripts/embed_camera_geotags.py

PNG files retain their catalogue location in camera_locations.json because
standard PNG GPS EXIF support varies between applications. Convert them to
JPEG first if embedded GPS metadata is required outside this web prototype.
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "camera_test_data"

def rational(value):
    return (int(round(value * 1_000_000)), 1_000_000)

def dms(value):
    value = abs(value)
    deg = int(value)
    minutes_float = (value - deg) * 60
    minute = int(minutes_float)
    second = (minutes_float - minute) * 60
    return ((deg, 1), (minute, 1), rational(second))

locations = json.loads((DATA / "camera_locations.json").read_text(encoding="utf-8"))
for key, record in locations.items():
    source = next((DATA / f"{key}{ext}" for ext in (".jpg", ".jpeg", ".JPG", ".JPEG") if (DATA / f"{key}{ext}").exists()), None)
    if not source:
        print(f"{key}: no JPEG found; catalogue location remains available to the website")
        continue
    image = Image.open(source)
    exif = image.getexif()
    gps = {
        1: "N" if record["lat"] >= 0 else "S",
        2: dms(record["lat"]),
        3: "E" if record["lon"] >= 0 else "W",
        4: dms(record["lon"]),
    }
    exif[34853] = gps
    image.save(source, exif=exif, quality=95)
    print(f"{source.name}: {record['lat']}, {record['lon']}")
