from pathlib import Path
import cv2
from PIL import Image

ROOT = Path(__file__).parent / "stock videos"
POSTERS = ROOT / "posters"
POSTERS.mkdir(exist_ok=True)

for video_path in ROOT.glob("*.webm"):
    capture = cv2.VideoCapture(str(video_path))
    ok, frame = capture.read()
    capture.release()
    if not ok:
        raise RuntimeError(f"Could not read first frame from {video_path}")
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    image = Image.fromarray(rgb)
    image.save(POSTERS / f"{video_path.stem}.webp", "WEBP", quality=86, method=6)
    print(f"poster: {video_path.name}")
