"""Build the authored Spanish listening bank from 400 reviewed dialogue rows."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE_DIR = ROOT / "arcade/espanol-1-2"
SOURCE = ROOT / "tools/secret-content-es"
VERSION = "transmision-es-v1"
RENDER_VERSION = "chirp3-radio-es-v1-24000-96k"
VOICES = ("es-ES-Chirp3-HD-Umbriel", "es-ES-Chirp3-HD-Autonoe")
CATEGORIES = {
    "comunicacion": "COMUNICACIÓN COTIDIANA",
    "tiempo": "TIEMPO Y ACCIONES",
    "serestar": "SER, ESTAR Y DESCRIBIR",
    "viajes": "VIAJES Y ORIENTACIÓN",
    "espana": "ESPAÑA Y CULTURA",
}


def make_bank():
    cases = []
    for source in sorted(SOURCE.glob("*.psv")):
        level_text, category = source.stem.split("-", 1)
        if level_text not in {"1", "2"} or category not in CATEGORIES:
            raise ValueError(f"Unexpected source file: {source.name}")
        rows = [line.strip() for line in source.read_text(encoding="utf-8").splitlines()
                if line.strip() and not line.startswith("#")]
        if len(rows) != 40:
            raise ValueError(f"{source.name}: expected 40 authored cases, got {len(rows)}")
        for index, row in enumerate(rows):
            fields = [part.strip() for part in row.split("|")]
            if len(fields) != 8 or not all(fields):
                raise ValueError(f"{source.name}:{index + 1}: expected 8 non-empty fields")
            agent, control, question, answer, *rest = fields
            wrong, why = rest[:3], rest[3]
            if len(set([answer] + wrong)) != 4:
                raise ValueError(f"{source.name}:{index + 1}: answer options must be unique")
            case_id = f"{level_text}-{category}-{index + 1:02}"
            voice_pair = VOICES if index % 2 == 0 else VOICES[::-1]
            rate = 0.94 if level_text == "1" else 0.98
            dialogue = [
                {"speaker": speaker, "voice": voice, "text": text}
                for speaker, voice, text in zip(("AGENTE", "CONTROL"), voice_pair, (agent, control))
            ]
            signature = json.dumps(
                [RENDER_VERSION, rate, dialogue], ensure_ascii=False, sort_keys=True
            )
            digest = hashlib.sha256(signature.encode("utf-8")).hexdigest()[:16]
            cases.append({
                "id": case_id,
                "level": int(level_text),
                "cat": category,
                "difficulty": index // 10 + 1,
                "op": f"OPERACIÓN {CATEGORIES[category]} {index + 1:02}",
                "dialogue": dialogue,
                "rate": rate,
                "audioFile": f"v1/{case_id}-{digest}.mp3",
                "audio": " ".join(turn["text"] for turn in dialogue),
                "question": question,
                "answer": answer,
                "wrong": wrong,
                "why": why,
            })

    if len(cases) != 400 or len({case["id"] for case in cases}) != 400:
        raise ValueError("Expected exactly 400 unique Spanish transmissions")
    if len({case["audio"] for case in cases}) != 400:
        raise ValueError("Repeated Spanish dialogue detected")
    if len({case["question"].casefold().strip() for case in cases}) != 400:
        raise ValueError("Repeated Spanish comprehension prompt detected")
    for level in (1, 2):
        subset = [case for case in cases if case["level"] == level]
        if len(subset) != 200:
            raise ValueError(f"Class {level}: expected 200 cases, got {len(subset)}")
        for category in CATEGORIES:
            group = [case for case in subset if case["cat"] == category]
            if len(group) != 40:
                raise ValueError(f"Class {level}/{category}: expected 40 cases, got {len(group)}")
            if [sum(case["difficulty"] == band for case in group) for band in range(1, 5)] != [10] * 4:
                raise ValueError(f"Class {level}/{category}: expected 10 cases per difficulty band")
    return {"version": VERSION, "renderVersion": RENDER_VERSION, "cases": cases}


def build():
    bank = make_bank()
    text = json.dumps(bank, ensure_ascii=False, indent=2)
    (PAGE_DIR / "transmision-secreta-bank.json").write_text(text + "\n", encoding="utf-8")
    (PAGE_DIR / "transmision-secreta-bank.js").write_text(
        "// Generated from the authored Spanish dialogue rows.\n"
        "window.FERRARIS_SECRET_BANK_ES = " + text + ";\n",
        encoding="utf-8",
    )
    print("Verified 400 Spanish dialogues: 200 per class, 40 per category, 10 per difficulty band.")


if __name__ == "__main__":
    build()

