# Usage: python compose-ambience.py out.wav   (needs numpy and scipy), then encode to MP3 with ffmpeg.
"""Original ambient piano + pad composition for Glimpse Salon.
Synthesised from scratch (no samples), so it carries no third-party rights.
Output: 48 kHz stereo WAV, seamless loop, then encoded to MP3 with ffmpeg."""
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
import sys

SR = 48000
BPM = 56
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(7)

def hz(n):  # MIDI note to frequency
    return 440.0 * 2 ** ((n - 69) / 12)

def piano(note, dur, vel=0.5):
    """Soft felt-piano style tone: a few decaying partials with gentle attack."""
    n = int(SR * (dur + 3.5))
    t = np.arange(n) / SR
    f = hz(note)
    out = np.zeros(n)
    for k, amp in enumerate([1.0, 0.42, 0.18, 0.09, 0.05, 0.025], start=1):
        fk = f * k * (1 + 0.0004 * k * k)               # slight inharmonicity
        decay = 1.6 + 2.2 * k                            # higher partials fade faster
        out += amp * np.sin(2 * np.pi * fk * t + rng.random() * 6.28) * np.exp(-decay * t / 2.6)
    attack = np.minimum(1, t / 0.012)
    release = np.ones(n); r0 = int(SR * dur)
    release[r0:] = np.exp(-(t[r0:] - dur) * 2.2)
    return vel * out * attack * release

def pad(notes, dur):
    """Warm, slow-swelling pad under each chord."""
    n = int(SR * (dur + 2.0))
    t = np.arange(n) / SR
    out = np.zeros(n)
    for m in notes:
        for det in (-0.12, 0.0, 0.12):
            f = hz(m) * 2 ** (det / 12)
            out += np.sin(2 * np.pi * f * t) + 0.12 * np.sin(2 * np.pi * 2 * f * t)
    env = np.minimum(1, t / 2.2) * np.where(t < dur, 1, np.exp(-(t - dur) * 1.4))
    return out * env / (len(notes) * 3)

# Chords (MIDI): Dmaj9, Bm9, Gmaj7#11, Asus2 — calm, unresolved, loops naturally
CHORDS = [
    [50, 57, 61, 64, 66],   # D A C# E F#
    [47, 54, 57, 61, 62],   # B F# A C# D
    [43, 50, 54, 57, 61],   # G D F# A C#
    [45, 52, 57, 59, 64],   # A E A B E
]
MELODY_SCALE = [74, 76, 78, 81, 83, 85, 86]   # D major pentatonic-ish, upper register

LOOP_BARS = 16                        # 4 passes of the progression
loop_len = LOOP_BARS * BAR
total = loop_len + 6.0                # extra tail for the loop crossfade
mix_l = np.zeros(int(SR * total)); mix_r = np.zeros_like(mix_l)

def add(sig, start, pan=0.0, gain=1.0):
    i = int(SR * start)
    j = min(len(mix_l), i + len(sig))
    s = sig[: j - i] * gain
    mix_l[i:j] += s * np.sqrt((1 - pan) / 2)
    mix_r[i:j] += s * np.sqrt((1 + pan) / 2)

for bar in range(LOOP_BARS + 1):      # one extra bar feeds the tail
    chord = CHORDS[bar % 4]
    t0 = bar * BAR
    add(pad(chord[1:], BAR), t0, 0.0, 0.32)
    # rolled chord: bass then gently arpeggiated upper notes
    add(piano(chord[0] - 12, BAR, 0.30), t0, -0.15)
    for i, m in enumerate(chord[1:]):
        add(piano(m, BAR * 0.9, 0.16), t0 + 0.11 * i + rng.random() * 0.02, -0.3 + 0.15 * i)
    # sparse melody: 2-3 notes per bar, placed on soft off-beats
    for beat in sorted(rng.choice([0.5, 1.5, 2, 2.5, 3, 3.5], size=rng.integers(1, 3), replace=False)):
        note = int(rng.choice(MELODY_SCALE[:5] if bar % 4 != 3 else MELODY_SCALE[2:]))
        add(piano(note, BEAT * 1.6, 0.13 + rng.random() * 0.04), t0 + beat * BEAT, 0.25)

# Gentle reverb: decaying stereo noise impulse
ir_len = int(SR * 3.2)
tt = np.arange(ir_len) / SR
ir_l = rng.standard_normal(ir_len) * np.exp(-tt * 2.1)
ir_r = rng.standard_normal(ir_len) * np.exp(-tt * 2.1)
lp = butter(2, 5000, "low", fs=SR, output="sos")
ir_l = sosfilt(lp, ir_l); ir_r = sosfilt(lp, ir_r)
ir_l /= np.abs(ir_l).sum() ** 0.5 * 9; ir_r /= np.abs(ir_r).sum() ** 0.5 * 9
wet_l = fftconvolve(mix_l, ir_l)[: len(mix_l)]
wet_r = fftconvolve(mix_r, ir_r)[: len(mix_r)]
L = 0.72 * mix_l + 0.55 * wet_l
R = 0.72 * mix_r + 0.55 * wet_r

# Soften the top end a little more
lp2 = butter(2, 9000, "low", fs=SR, output="sos")
L = sosfilt(lp2, L); R = sosfilt(lp2, R)

# Seamless loop: fold the tail back over the start with an equal-power crossfade
n_loop = int(SR * loop_len)
xf = int(SR * 4.0)
fade = np.sin(np.linspace(0, np.pi / 2, xf))
for ch in (L, R):
    ch[:xf] = ch[:xf] * fade + ch[n_loop:n_loop + xf] * np.cos(np.linspace(0, np.pi / 2, xf))
L = L[:n_loop]; R = R[:n_loop]

st = np.stack([L, R], axis=1)
st /= np.abs(st).max()
st *= 10 ** (-4 / 20)                 # peak at -4 dBFS; the site plays it quietly anyway
pcm = (st * 32767).astype(np.int16)

import wave
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(f"loop length {loop_len:.1f}s")
