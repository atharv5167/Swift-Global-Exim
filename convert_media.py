from pathlib import Path

import cv2
from PIL import Image

ROOT = Path(__file__).parent / "stock videos"

for source in ROOT.iterdir():
    if source.suffix.lower() in {".png", ".jpg", ".jpeg"}:
        target = source.with_suffix(".webp")
        with Image.open(source) as image:
            if image.mode not in {"RGB", "RGBA"}:
                image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
            image.save(target, "WEBP", quality=88, method=6)
        print(f"image: {source.name} -> {target.name}")

    if source.suffix.lower() == ".mp4":
        target = source.with_suffix(".webm")
        capture = cv2.VideoCapture(str(source))
        if not capture.isOpened():
            raise RuntimeError(f"Could not open {source}")
        width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))
        fps = capture.get(cv2.CAP_PROP_FPS) or 30
        writer = cv2.VideoWriter(str(target), cv2.VideoWriter_fourcc(*"VP80"), fps, (width, height))
        if not writer.isOpened():
            capture.release()
            raise RuntimeError("WebM encoder is unavailable in the installed OpenCV build")
        while True:
            ok, frame = capture.read()
            if not ok:
                break
            writer.write(frame)
        capture.release()
        writer.release()
        print(f"video: {source.name} -> {target.name}")
