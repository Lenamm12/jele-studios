"""Extract unchanged logo layers and synthesize a small original impact sound."""

from pathlib import Path
import math
import struct
import wave
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
PUBLIC.mkdir(exist_ok=True)
symbol = Image.open(ROOT.parent / "icons/symbol512_transparent.png").convert("RGBA")
symbol.crop(symbol.getchannel("A").getbbox()).save(PUBLIC / "pudding.png")
wordmark = Image.open(ROOT.parent / "icons/Jele Studios - kurz.png").convert("RGBA")
single_line = Image.open(ROOT.parent / "icons/Jele Studios.png").convert("RGBA")
single_line.crop(single_line.getchannel("A").getbbox()).save(
    PUBLIC / "wordmark-single-line.png"
)
for name, box in [("jele", (0, 0, 671, 238)), ("studios", (0, 238, 671, 387))]:
    layer = wordmark.crop(box)
    layer.crop(layer.getchannel("A").getbbox()).save(PUBLIC / f"{name}.png")

rate = 48000
samples = []
for i in range(int(rate * 0.6)):
    t = i / rate
    phase = 2 * math.pi * (110 * t + 240 * 0.055 * (1 - math.exp(-t / 0.055)))
    envelope = (1 - math.exp(-t * 650)) * math.exp(-t * 12)
    sample = envelope * (math.sin(phase) + 0.16 * math.sin(phase * 2.03))
    samples.append(struct.pack("<h", int(11000 * sample)))
with wave.open(str(PUBLIC / "plop.wav"), "wb") as output:
    output.setparams((1, 2, rate, 0, "NONE", "not compressed"))
    output.writeframes(b"".join(samples))
