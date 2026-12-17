"""Misura i silenzi dove una frase e' divisa in due audio alla virgola e li salva in
audio/<materia>/pause.json, cosi' il lettore puo' accorciarli senza toccare gli mp3.
Per ogni frase: "f" = quando finisce la voce, "i" = quando comincia, "d" = durata del file.
Uso: python tools/pause.py [materia ...]   (senza argomenti: tutte le materie)"""
import glob, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

MARGINE = 0.10  # silenzio lasciato su ogni lato: non taglia le consonanti deboli

def misura(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=n=-45dB:d=0.05",
                        "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r)
    if not m:
        return None
    d = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
    s = [(float(b) - float(l), float(b)) for b, l in
         re.findall(r"silence_end: ([\d.]+) \| silence_duration: ([\d.]+)", r)]
    inizio = s[0][1] if s and s[0][0] < 0.06 else 0
    fine = s[-1][0] if s and s[-1][1] > d - 0.1 else d
    return inizio, fine, d

def materia_pause(m):
    voci = []
    for f in sorted(glob.glob(f"episodi/{m}/episodio-*.json")):
        e = json.load(open(f, encoding="utf-8"))
        s = e["sentences"]
        for k in range(1, len(s)):
            if s[k - 1]["text"].rstrip().endswith(",") and not s[k].get("p"):
                voci += [(e["episode"], k, "f"), (e["episode"], k + 1, "i")]
    percorsi = {(e, n): f"audio/{m}/episodio-{e}/frase-{n:02d}.mp3" for e, n, _ in voci}
    percorsi = {k: p for k, p in percorsi.items() if os.path.exists(p)}
    with ThreadPoolExecutor(os.cpu_count()) as ex:
        mis = dict(zip(percorsi, ex.map(misura, percorsi.values())))
    out = {}
    for e, n, tipo in voci:
        if not mis.get((e, n)):
            continue
        inizio, fine, d = mis[e, n]
        v = out.setdefault(e, {}).setdefault(str(n), {"d": round(d, 2)})
        if tipo == "i" and inizio > MARGINE:
            v["i"] = round(inizio - MARGINE, 2)
        if tipo == "f" and fine < d - MARGINE:
            v["f"] = round(fine + MARGINE, 2)
    if out:
        json.dump(out, open(f"audio/{m}/pause.json", "w"), separators=(",", ":"), sort_keys=True)
    return sum(len(v) for v in out.values())

if __name__ == "__main__":
    for m in sys.argv[1:] or sorted(os.path.basename(p.rstrip("/")) for p in glob.glob("episodi/*/")):
        print(m, materia_pause(m), flush=True)
