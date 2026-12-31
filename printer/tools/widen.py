"""Makes the wide machine (3 times the paper width) out of the machine's original render.

The machine was rendered once in Blender (a/marble.jpg with its masks, lights and head frames).
This script cuts that render at two columns where the roller, panel and carriage are uniform
(x=340 and x=615), moves the left and right parts outwards by 3 world units each, and stretches
the roller, panel and carriage across the gaps. The floor under the gaps and around the smaller
machine is grown from the render's own marble. Run from the printer folder:

    python3 tools/widen.py

Needs numpy, pillow, opencv-python-headless and scipy. Writes a/w-*.{jpg,png,webp} and tools/wide.json.
"""
import json, re, sys
from pathlib import Path
import numpy as np, cv2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
A = ROOT / 'a'
SRC = (ROOT / 'machine.js').read_text()
D = json.loads(re.search(r'/\*DATA\*/(\{.*?\});\n', SRC).group(1))
M = np.array(D['m'])
UP = 120                      # the picture starts 120 rows below the top of the plate
CL, CR = 340, 615             # the two cut columns (picture = plate columns)
BAND = {CL: (340, 860), CR: (327, 844)}   # rows of the machine on each cut column (plate rows)
EXTRA = 3.0                   # world units added on each side: paper 3 -> 9
K = 0.503                     # the new picture is shown at this scale
YC = 258                      # where row 0 of the new picture lands on the plate: the machine sits high, the paper runs down below it
W, FULL = 1080, 2340
rng = np.random.default_rng(7)

# ---------------- camera ----------------
def proj(x, y, z):
    x, y, z = np.broadcast_arrays(*(np.asarray(t, float) for t in (x, y, z)))
    c = np.stack([x, y, z, np.ones_like(x)], -1) @ M.T
    return np.stack([(c[..., 0] / c[..., 3] + 1) * 540, (1 - c[..., 1] / c[..., 3]) * 960], -1)

def unproj(u, v, z=0.0):
    u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    nx, ny = u / 540 - 1, 1 - v / 960
    A0 = M[0] - nx[..., None] * M[3]; A1 = M[1] - ny[..., None] * M[3]
    a1, b1, r1 = A0[..., 0], A0[..., 1], -(A0[..., 2] * z + A0[..., 3])
    a2, b2, r2 = A1[..., 0], A1[..., 1], -(A1[..., 2] * z + A1[..., 3])
    det = a1 * b2 - a2 * b1
    return (r1 * b2 - r2 * b1) / det, (a1 * r2 - a2 * r1) / det

# shift of 3 world units, by picture row: the machine rows take the depth where the paper leaves
# the machine, the floor rows their own depth
YEXIT = 1.95
def shift(vpic):
    vpic = np.asarray(vpic, float)
    _, yf = unproj(np.full_like(vpic, 540.0), vpic)
    y = np.minimum(yf, YEXIT)
    return proj(EXTRA, y, 0.05) - proj(0.0, y, 0.05)        # (..., 2): +x right, y up is negative

ROWS = np.arange(-200, FULL + 200)
SH = shift(ROWS - UP)                                         # by plate row
def sh(vplate):
    i = np.clip(np.round(vplate).astype(int) + 200, 0, len(ROWS) - 1)
    return SH[i, 0], SH[i, 1]

# ---------------- the warp: new plate coords -> old plate coords ----------------
NX0 = -int(np.ceil(SH[:, 0].max())) - 20                      # leftmost new column
NW = W + 2 * (-NX0)
NY0, NH = -60, FULL + 120

def inverse(X, Y):
    """Returns old (u,v), the section (0 left, 1 gap L, 2 middle, 3 gap R, 4 right) and t in the gaps."""
    sx, sy = sh(Y)
    sec = np.full(X.shape, 2, np.int8)
    sec[X < CL] = 1; sec[X < CL - sx] = 0
    sec[X > CR] = 3; sec[X > CR + sx] = 4
    u = X.astype(float).copy(); v = Y.astype(float).copy(); t = np.zeros(X.shape)
    for _ in range(3):                                         # the shift depends on the old row
        sx, sy = sh(v)
        m = sec == 0; u[m] = X[m] + sx[m]; v[m] = Y[m] + sy[m]
        m = sec == 4; u[m] = X[m] - sx[m]; v[m] = Y[m] - sy[m]
        m = sec == 1; t[m] = np.clip((CL - X[m]) / sx[m], 0, 1); u[m] = CL; v[m] = Y[m] + t[m] * sy[m]
        m = sec == 3; t[m] = np.clip((X[m] - CR) / sx[m], 0, 1); u[m] = CR; v[m] = Y[m] - t[m] * sy[m]
        m = sec == 2; u[m] = X[m]; v[m] = Y[m]
    return u, v, sec, t

def grid():
    Y, X = np.mgrid[NY0:NY0 + NH, NX0:NX0 + NW]
    return X, Y

def remap(img, u, v, interp=cv2.INTER_LINEAR, border=cv2.BORDER_REPLICATE):
    return cv2.remap(img, u.astype(np.float32), v.astype(np.float32), interp, borderMode=border)

if __name__ == '__main__' and 'warp' in sys.argv:
    plate = np.asarray(Image.open(A / 'marble.jpg').convert('RGB'))
    X, Y = grid(); u, v, sec, t = inverse(X, Y)
    out = remap(plate, u, v)
    gap = (sec == 1) | (sec == 3)
    lo = np.where(sec == 1, BAND[CL][0], BAND[CR][0]); hi = np.where(sec == 1, BAND[CL][1], BAND[CR][1])
    unknown = gap & ((v < lo) | (v > hi))
    vis = out.copy(); vis[unknown] = (vis[unknown] * .3 + np.array([255, 0, 255]) * .7).astype(np.uint8)
    Image.fromarray(vis).resize((NW // 2, NH // 2)).save(sys.argv[2])
    print('new size', NW, NH, 'x0', NX0)

# ---------------- pinch rollers in the gaps ----------------
ROLL = (382, 640, 455, 714)          # roller 2 with a little paper around it (plate px)
ROLL_C = 418.5
TILT = -0.047                         # rows per column along the machine
def rollers(sx0):
    """New-plate centres of the rollers added in each gap: four between the rollers on both sides."""
    l = [292.0 - sx0, 418.5]; r = [542.5, 668.0 + sx0]
    return [l[0] + (l[1] - l[0]) * k / 5 for k in range(1, 5)] + [r[0] + (r[1] - r[0]) * k / 5 for k in range(1, 5)]

def shadow_cells():
    """The head-shadow atlas (a/shad.webp): 8x7 frames, each a factor over picture rect 60,470 940x540 (0.5 grey = no change)."""
    im = np.asarray(Image.open(A / 'shad.webp').convert('L')).astype(np.float32)
    ch, cw = im.shape[0] // 7, im.shape[1] // 8
    return np.stack([im[(i >> 3) * ch:(i >> 3) * ch + ch, (i % 8) * cw:(i % 8) * cw + cw] for i in range(56)]) / 127.5

def base_plate():
    """The plate as the old page showed it: what every head frame darkens the same way (the machine's own shading,
    pinch rollers, the cable on the rail, the legs) is part of the machine, so it goes into the plate and is warped with it."""
    plate = np.asarray(Image.open(A / 'marble.jpg').convert('RGB')).astype(np.float32)
    S = np.median(np.maximum(shadow_cells(), 1 / 127.5), 0)
    S = cv2.resize(S, (940, 540), interpolation=cv2.INTER_LINEAR)
    plate[470 + UP:1010 + UP, 60:1000] *= S[..., None]
    return np.clip(plate + 0.5, 0, 255).astype(np.uint8)

def build_shadow(hinfo):
    """Only what moves with the head stays in the shadow frames; near the middle it is kept close to the head."""
    f = shadow_cells(); S = np.median(np.maximum(f, 1 / 127.5), 0); dyn = f / S
    n, ch, cw = dyn.shape; xs = 60 + (np.arange(cw) + .5) * 940 / cw
    for i in range(n):
        cx = D['hb'][i][0] + hinfo[i][0]
        if CL - 60 < cx < CR + 60:
            w = np.clip((xs - (cx - 230)) / 50, 0, 1) * np.clip(((cx + 250) - xs) / 60, 0, 1)
            dyn[i] = 1 + (dyn[i] - 1) * w[None, :]
    out = np.zeros((ch * 7, cw * 8), np.float32) + 1
    for i in range(n):
        out[(i >> 3) * ch:(i >> 3) * ch + ch, (i % 8) * cw:(i % 8) * cw + cw] = dyn[i]
    return Image.fromarray(np.clip(out * 127.5 + .5, 0, 255).astype(np.uint8))

def warp_plate(plate):
    X, Y = grid(); u, v, sec, t = inverse(X, Y)
    gap = (sec == 1) | (sec == 3)
    lo = np.where(sec == 1, BAND[CL][0], BAND[CR][0]); hi = np.where(sec == 1, BAND[CL][1], BAND[CR][1])
    known = ~(gap & ((v < lo - 1) | (v > hi + 1)))
    known &= (u >= 0) & (u <= W - 1) & (v >= 0) & (v <= FULL - 1)
    # rollers: inside a roller's footprint the gap takes roller 2 instead of the cut column
    sx0 = float(sh(700)[0])
    wgt = np.zeros(X.shape); uu = u.copy(); vv = v.copy()
    x0, y0, x1, y1 = ROLL; hw = (x1 - x0) / 2
    for cx in rollers(sx0):
        side = CL if cx < CL else CR
        m = gap & (np.abs(X - cx) < hw) & (v > y0 - 6) & (v < y1 + 6)
        du = X[m] - cx
        a = np.clip((hw - np.abs(du)) / 7, 0, 1) * np.clip(np.minimum(v[m] - y0, y1 - v[m]) / 7, 0, 1)
        wgt[m] = a; uu[m] = ROLL_C + du; vv[m] = v[m] + (ROLL_C - side) * TILT
    out = remap(plate, u, v).astype(float)
    alt = remap(plate, uu, vv).astype(float)
    out = out * (1 - wgt[..., None]) + alt * wgt[..., None]
    return out.astype(np.uint8), known, (u, v, sec, t)

# ---------------- the plaque ----------------
PLQ = np.array([[247, 1688], [884, 1648], [908, 1866], [258, 1912]], float)   # corners with the gold edge

def poly_mask(shape, pts, grow=0):
    m = np.zeros(shape, np.uint8); cv2.fillPoly(m, [np.round(pts).astype(np.int32)], 1)
    if grow: m = cv2.dilate(m, np.ones((2 * grow + 1, 2 * grow + 1), np.uint8))
    return m.astype(bool)

# ---------------- canvas ----------------
LEVEL = 3.24       # degrees: the camera leaned, and three times the width made it show; the page turns everything so the machine stands level
PLQ_LEVEL = 3.83   # the plaque leaned a little more
AFF = None         # new-plate coords -> page: canvas = A @ (X, Y) + b; set by set_affine()

def turn(deg):
    a = np.radians(deg); return np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])

def set_affine(warped, known):
    """Scale K, turned by LEVEL, the machine in the middle of the page and at the height YC gives it."""
    global AFF
    m = (known & ~is_marble(warped))[::3, ::3]
    i, j = np.nonzero(m); X = NX0 + 3 * j; Y = NY0 + 3 * i; k = (Y > 250) & (Y < 1300); X, Y = X[k], Y[k]
    R = turn(LEVEL); pc = np.array([(np.percentile(X, .5) + np.percentile(X, 99.5)) / 2, (np.percentile(Y, .5) + np.percentile(Y, 99.5)) / 2])
    A = K * R; b = np.array([540, YC + K * pc[1]]) - A @ pc
    cx = (A @ np.stack([X, Y]) + b[:, None])[0]
    b[0] += 540 - (np.percentile(cx, .5) + np.percentile(cx, 99.5)) / 2
    AFF = (A, b)

def to_canvas(img, interp=cv2.INTER_AREA, border=cv2.BORDER_CONSTANT):
    """New-plate image (NH x NW) -> plate of the page (FULL x W): scaled by K first, then turned and placed."""
    A, b = AFF
    nw, nh = int(round(NW * K)), int(round(NH * K)); kx, ky = nw / NW, nh / NH
    small = cv2.resize(img, (nw, nh), interpolation=interp)
    S = np.array([[1 / kx, 0, NX0 - .5 + .5 / kx], [0, 1 / ky, NY0 - .5 + .5 / ky]])   # small pixel -> new-plate coords
    T = np.hstack([A @ S[:, :2], (A @ S[:, 2] + b)[:, None]])
    out = cv2.warpAffine(small, T, (W, FULL), flags=cv2.INTER_LINEAR, borderMode=border)
    inside = cv2.warpAffine(np.ones((nh, nw), np.float32), T, (W, FULL), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT) > .999
    return out, inside, None

def canvas_of(X, Y):
    """New-plate coords -> page plate coords."""
    A, b = AFF; c = A @ np.stack([np.asarray(X, float), np.asarray(Y, float)]) + b[:, None] if np.ndim(X) else A @ [X, Y] + b
    return c[0], c[1]

# ---------------- marble: grown from the render's own clean marble ----------------
def is_marble(img):
    f = img.astype(np.int32); r, g, b = f[..., 0], f[..., 1], f[..., 2]
    return ((g - r > 10) & (g >= b)) | ((r - b > 45) & (r > g) & (g > b))

def lowpass(img, w, sigma):
    """Colour of the light, from the pixels where w>0 only, filled everywhere (pull-push)."""
    img = img.astype(np.float32); w = w.astype(np.float32)
    lv = []
    num = cv2.GaussianBlur(img * w[..., None], (0, 0), sigma); den = cv2.GaussianBlur(w, (0, 0), sigma)
    while True:
        lv.append((num, den))
        if min(num.shape[:2]) < 8: break
        num = cv2.pyrDown(num); den = cv2.pyrDown(den)
    est = lv[-1][0].sum((0, 1)) / max(lv[-1][1].sum(), 1e-6)
    cur = np.broadcast_to(est, lv[-1][0].shape).astype(np.float32)
    for num, den in reversed(lv):
        if cur.shape[:2] != num.shape[:2]: cur = cv2.resize(cur, (num.shape[1], num.shape[0]), interpolation=cv2.INTER_LINEAR)
        a = np.clip(den / 0.25, 0, 1)[..., None]
        cur = a * (num / np.maximum(den, 1e-6)[..., None]) + (1 - a) * cur
    return cur

def _cut(err, axis_len):
    """Minimum-error path through an overlap band (rows x cols, path runs down the rows). Returns, per row,
    the column where the band switches from old to new."""
    h, w = err.shape; E = err.copy(); back = np.zeros((h, w), np.int8)
    for i in range(1, h):
        prev = np.pad(E[i - 1], 1, constant_values=np.inf)
        trio = np.stack([prev[:-2], prev[1:-1], prev[2:]])
        k = trio.argmin(0); back[i] = k - 1; E[i] += trio[k, np.arange(w)]
    path = np.zeros(h, int); path[-1] = int(E[-1].argmin())
    for i in range(h - 1, 0, -1): path[i - 1] = np.clip(path[i] + back[i, path[i]], 0, w - 1)
    return path

def quilt(F, fixed, todo, samples, P=64, O=16, seed=3):
    """Fills F where todo, patch by patch (image quilting): each patch is chosen to match what is already
    there and is cut in along the path of least difference."""
    r = np.random.default_rng(seed)
    have = fixed.copy(); out = F.copy()
    used = [np.zeros(((S.shape[0] >> 4) + 1, (S.shape[1] >> 4) + 1)) for S in samples]
    OK = [(cv2.boxFilter((S.max(2) > 20).astype(np.float32), -1, (P, P), anchor=(0, 0), normalize=False, borderType=cv2.BORDER_CONSTANT) < 0.5).astype(np.uint8) for S in samples]
    ys, xs = np.where(todo)
    if not len(ys): return out
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    st = P - O; H, Wd = F.shape[:2]
    for y in range(max(0, y0 - O), y1, st):
        for x in range(max(0, x0 - O), x1, st):
            ya, xa = min(y, H - P), min(x, Wd - P)
            need = todo[ya:ya + P, xa:xa + P] & ~have[ya:ya + P, xa:xa + P]
            if not need.any(): continue
            T = out[ya:ya + P, xa:xa + P]; m = have[ya:ya + P, xa:xa + P]
            best = []
            for si, S in enumerate(samples):
                if m.sum() > 8:
                    R = cv2.matchTemplate(S, T, cv2.TM_SQDIFF, mask=np.repeat(m[..., None], 3, 2).astype(np.float32)) / m.sum()
                else:
                    R = r.random((S.shape[0] - P + 1, S.shape[1] - P + 1)).astype(np.float32)
                R[~np.isfinite(R)] = 1e9
                R[OK[si][:R.shape[0], :R.shape[1]] == 0] = 1e9
                U = used[si]; R = R * (1 + 0.6 * U[np.arange(R.shape[0])[:, None] >> 4, np.arange(R.shape[1])[None] >> 4])
                for k in np.argsort(R, None)[:12]: best.append((float(R.flat[k]), si, *np.unravel_index(k, R.shape)))
            best.sort(); lim = best[0][0] * 1.3 + 1e-4
            cand = [b for b in best if b[0] <= lim]; _, si, py, px = cand[r.integers(len(cand))]
            U = used[si]; U[py >> 4:(py + P) >> 4, px >> 4:(px + P) >> 4] += 1
            patch = samples[si][py:py + P, px:px + P]
            err = ((patch - T) ** 2).sum(2); err[~m] = 0
            take = np.ones((P, P), bool)
            # a cut on every side where the overlap is already filled
            for side in range(4):
                band = [(slice(None), slice(0, O)), (slice(0, O), slice(None)), (slice(None), slice(P - O, P)), (slice(P - O, P), slice(None))][side]
                if m[band].mean() < 0.5: continue
                e = err[band]
                if side in (1, 3): e = e.T
                if side in (2, 3): e = e[:, ::-1]
                path = _cut(e + 1e-3, O)
                cols = np.arange(O)[None, :]
                newside = cols >= path[:, None]          # pixels past the path take the patch
                if side in (2, 3): newside = newside[:, ::-1]
                if side in (1, 3): newside = newside.T
                take[band] &= newside
            take |= need
            a = cv2.GaussianBlur(take.astype(np.float32), (0, 0), 1.0)
            a[need] = np.maximum(a[need], 0.999); a[~(m | need)] = 0
            out[ya:ya + P, xa:xa + P] = T * (1 - a[..., None]) + patch * a[..., None]
            have[ya:ya + P, xa:xa + P] |= need
    return out

def marble_samples(plate):
    boxes = [(0, 0, 1080, 288), (0, 1935, 1080, 2340), (300, 1060, 808, 1600), (930, 1615, 1080, 1930)]
    out = []
    for x0, y0, x1, y1 in boxes:
        s = cv2.resize(plate[y0:y1, x0:x1], None, fx=K, fy=K, interpolation=cv2.INTER_AREA).astype(np.float32)
        lp = lowpass(s, np.ones(s.shape[:2]), 48 * K)
        f = s / np.maximum(lp, 1)
        bad = ~is_marble(s.astype(np.uint8))
        f[cv2.dilate(bad.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)] = 50.0   # never chosen
        out += [f, f[::-1, ::-1].copy()]                     # and turned half round, for more variety
    return out

def build_plate():
    plate = base_plate()
    warped, known, (u, v, sec, t) = warp_plate(plate)
    plq = remap(poly_mask(plate.shape[:2], PLQ, grow=20).astype(np.float32), u, v, cv2.INTER_LINEAR, cv2.BORDER_CONSTANT) > 0.01
    known &= ~plq
    floor = remap(poly_mask(plate.shape[:2], np.array([[196, 856], [836, 842], [836, 1060], [196, 1060]], float)).astype(np.float32), u, v, cv2.INTER_LINEAR, cv2.BORDER_CONSTANT) > 0.01
    known &= ~(floor & (sec == 2))
    set_affine(warped, known)
    canvas, inside, _ = to_canvas(warped)
    kc, _, _ = to_canvas(known.astype(np.float32)); kc = (kc > 0.98) & inside
    # the light on the floor: measured on the original marble, stretched across the gaps like the machine
    mo = is_marble(plate) & ~poly_mask(plate.shape[:2], PLQ, grow=20)
    lpo = lowpass(plate, mo, 48)
    lpw = remap(lpo, u, v)
    lpc, _, _ = to_canvas(lpw)
    lpc = lowpass(lpc, inside, 30) * (~inside[..., None]) + lpc * inside[..., None]
    machine = kc & ~is_marble(canvas)
    machine = cv2.morphologyEx(machine.astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)).astype(bool)
    machine = cv2.dilate(machine.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & kc
    marble = kc & ~machine
    lp = lpc.astype(np.float32)
    F = canvas.astype(np.float32) / np.maximum(lp, 1)
    todo = ~kc
    G = quilt(F, marble, todo, marble_samples(plate))
    out = np.clip(G * lp, 0, 255)
    out[machine] = canvas[machine]
    return out.astype(np.uint8), (u, v, sec, t)


PLQ_SCALE, PLQ_Y = 0.60, 262           # the plaque on the new plate, above the machine: its size and the row of its centre

def place_plaque(img, plate):
    """Cuts the plaque out of the original plate and lays it, smaller, under the machine with a soft shadow."""
    m = poly_mask(plate.shape[:2], PLQ, grow=1).astype(np.float32)
    m = cv2.GaussianBlur(m, (0, 0), 0.8)
    x0, y0 = PLQ.min(0).astype(int) - 6; x1, y1 = PLQ.max(0).astype(int) + 6
    rgb = plate[y0:y1, x0:x1].astype(np.float32); a = m[y0:y1, x0:x1]
    w, h = int((x1 - x0) * PLQ_SCALE), int((y1 - y0) * PLQ_SCALE)
    rgb = cv2.resize(rgb, (w, h), interpolation=cv2.INTER_AREA); a = cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA)
    # level: turned about its middle, on a margin so the corners stay
    pad = 12; rgb = cv2.copyMakeBorder(rgb, pad, pad, pad, pad, cv2.BORDER_REPLICATE); a = cv2.copyMakeBorder(a, pad, pad, pad, pad, cv2.BORDER_CONSTANT)
    w, h = w + 2 * pad, h + 2 * pad; R = turn(PLQ_LEVEL); c = np.array([w / 2, h / 2]); T = np.hstack([R, (c - R @ c)[:, None]])
    rgb = cv2.warpAffine(rgb, T, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); a = cv2.warpAffine(a, T, (w, h), flags=cv2.INTER_LINEAR)
    ox, oy = 540 - w // 2, PLQ_Y - h // 2
    out = img.astype(np.float32)
    sh_ = np.zeros(img.shape[:2], np.float32); sh_[oy + 10:oy + 10 + h, ox + 6:ox + 6 + w] = a
    sh_ = cv2.GaussianBlur(sh_, (0, 0), 9)
    out *= (1 - 0.55 * sh_)[..., None]
    reg = out[oy:oy + h, ox:ox + w]
    out[oy:oy + h, ox:ox + w] = reg * (1 - a[..., None]) + rgb * a[..., None]
    return np.clip(out, 0, 255).astype(np.uint8), (ox, oy, w, h)


def build_masks(uv):
    u, v, sec, t = uv
    # what hides the paper: the machine (mask.png, picture rows 500..940) and everything above picture row 560
    mo = np.zeros((FULL, W), np.float32); mo[:560 + UP] = 1
    mk = np.asarray(Image.open(A / 'mask.png').convert('L')).astype(np.float32) / 255
    mo[500 + UP:940 + UP] = np.maximum(mo[500 + UP:940 + UP], mk)
    mw = remap(mo, u, v, cv2.INTER_LINEAR, cv2.BORDER_REPLICATE)
    mc, inside, _ = to_canvas(mw, border=cv2.BORDER_REPLICATE)
    r0 = int(np.argmax(mc.min(1) < .999)) - 2; r1 = int(FULL - np.argmax(mc[::-1].max(1) > .001)) + 2
    mask = mc[r0:r1]
    # the light on the paper, measured in Blender over picture x 150..1000, y 560..1920
    lights = []
    for n in ('L', 'G'):
        im = np.asarray(Image.open(A / (n + '.webp')).convert('RGB')).astype(np.float32)
        im = cv2.resize(im, (850, 1360), interpolation=cv2.INTER_CUBIC)
        full = cv2.copyMakeBorder(im, 560 + UP, FULL - (1920 + UP), 150, W - 1000, cv2.BORDER_REPLICATE)
        lw = remap(full, u, v, cv2.INTER_LINEAR, cv2.BORDER_REPLICATE)
        lc, _, _ = to_canvas(lw, border=cv2.BORDER_REPLICATE)
        lights.append(lc)
    q0 = r0; q1 = min(FULL, int(canvas_of(540, 2240 + UP)[1]) + 60)
    L, G = [cv2.resize(l[q0:q1], (W // 2, (q1 - q0) // 2), interpolation=cv2.INTER_AREA) for l in lights]
    return mask, (r0, r1), L, G, (q0, q1)

def build_heads():
    """The head frames without their flat cable (the page draws a longer one); the clamp stays."""
    im = np.asarray(Image.open(A / 'heads.webp').convert('RGBA')).copy()
    cw, ch = D['cw'], D['ch']; info = []
    for i in range(len(D['hb'])):
        c, r = i % 8, i >> 3; cell = im[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw]
        a = cell[..., 3]; lum = cell[..., :3].mean(2)
        body = np.where((a[150:250] > 128).any(0))[0]; cx = (body.min() + body.max()) / 2
        c0 = int(np.where((a[8:20] > 128).any(0))[0].min()); c1 = c0 + 34
        py = next(rr for rr in range(40, 90) if ((a[rr] > 200) & (lum[rr] > 75)).sum() > 60)
        span = np.where((a[py + 6] > 200) & (lum[py + 6] > 60))[0]; p0, p1 = span.min(), span.max()
        keep = np.zeros(a.shape, bool); keep[py + 15:] = True
        keep[:py, c0:c1 + 1] = True
        keep[py:py + 15, max(0, p0 - 2):p1 + 3] = True; keep[py:py + 15, c0:c1 + 1] = True
        cell[..., 3] = np.where(keep, a, 0)
        info.append([round(float(cx), 1), c0])
    return Image.fromarray(im), info

def build_all():
    plate = base_plate()
    img, uv = build_plate()
    img, plq = place_plaque(img, plate)
    Image.fromarray(img).save(A / 'w-plate.jpg', quality=88, optimize=True, progressive=True)
    mask, (r0, r1), L, G, (q0, q1) = build_masks(uv)
    Image.fromarray(np.clip(mask * 255, 0, 255).astype(np.uint8)).save(A / 'w-mask.png', optimize=True)
    for n, l in (('L', L), ('G', G)):
        Image.fromarray(np.clip(l, 0, 255).astype(np.uint8)).save(A / f'w-{n}.webp', quality=92)
    heads, hinfo = build_heads()
    heads.save(A / 'w-heads.webp', quality=92, method=6)
    build_shadow(hinfo).save(A / 'w-shad.webp', lossless=True)
    sx0, sy0 = (float(x) for x in sh(700))
    # the page draws with the old camera; Tm moves its picture onto the new plate (old clip -> picture -> plate -> page -> new clip)
    Af, bf = AFF
    P1 = np.array([[540, 0, 540], [0, -960, 960 + UP], [0, 0, 1.]])
    P2 = np.vstack([np.hstack([Af, bf[:, None]]), [0, 0, 1]])
    P3 = np.array([[1 / 540, 0, -1], [0, -1 / 1170, 1], [0, 0, 1.]])
    H = P3 @ P2 @ P1
    Tm = np.array([[H[0, 0], H[0, 1], 0, H[0, 2]], [H[1, 0], H[1, 1], 0, H[1, 2]], [0, 0, 1, 0], [0, 0, 0, 1.]])
    ap = np.hstack([Af, (Af @ [0, UP] + bf)[:, None]])        # old picture px -> page px
    out = dict(k=K, a=[round(float(v), 7) for v in ap.flatten()], m=(Tm @ M).tolist(), cl=CL, cr=CR, sx=round(sx0, 2), sy=round(sy0, 2),
               mask=[r0, r1], light=[q0, q1], plaque=plq, head=hinfo,
               cable=dict(y=592.5, x=622, tilt=-0.057, gap=30, w=25, anchor=527, len=790))
    (ROOT / 'tools' / 'wide.json').write_text(json.dumps(out))
    print(json.dumps({k: v for k, v in out.items() if k not in ('m', 'head')}))

if __name__ == '__main__' and 'all' in sys.argv:
    build_all()
