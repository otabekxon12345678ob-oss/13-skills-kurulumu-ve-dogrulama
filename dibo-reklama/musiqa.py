# Reklama orqasi uchun yengil, bayramona fon musiqasini (pad + qo'ng'iroqchalar) yasaydi.
# Ishlatish:  python3 musiqa.py   -> musiqa.wav
import wave
from pathlib import Path

import numpy as np

SR = 44100
DUR = 16.4
t = np.arange(int(SR * DUR)) / SR
out = np.zeros_like(t)

def note(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)

# Akkordlar: C - Am - F - G (har biri 2 takt), 100 BPM
bpm = 100
beat = 60 / bpm
chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
bar = beat * 4

# Yumshoq pad
for i in range(int(DUR / bar) + 1):
    c = chords[i % 4]
    s, e = i * bar, (i + 1) * bar
    m = (t >= s) & (t < e + 0.4)
    tt = t[m] - s
    env = np.minimum(1, tt / 0.6) * np.exp(-np.maximum(0, tt - bar) * 6)
    for n in c:
        f = note(n - 12)
        out[m] += 0.05 * env * (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt + 0.5))

# Qo'ng'iroqcha arpedjio (sakkizlik notalar)
arp = [0, 2, 1, 2]
for k in range(int(DUR / (beat / 2))):
    s = k * beat / 2
    c = chords[int(s / bar) % 4]
    n = c[arp[k % 4]] + 24
    m = (t >= s) & (t < s + 1.2)
    tt = t[m] - s
    f = note(n)
    env = np.exp(-tt * 4.5)
    out[m] += 0.045 * env * (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2.76 * f * tt) * np.exp(-tt * 8))

# Boshida va oxirida yumshoq kirish/chiqish
fade = np.minimum(1, t / 0.8) * np.minimum(1, (DUR - t) / 1.2)
out *= fade
out /= np.max(np.abs(out)) / 0.8

pcm = (out * 32767).astype(np.int16)
path = Path(__file__).with_name("musiqa.wav")
with wave.open(str(path), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("Tayyor:", path.name)
