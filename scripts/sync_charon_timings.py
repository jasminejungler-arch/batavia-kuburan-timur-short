"""Exact Whisper word-level alignment for Charon VO (Batavia, Kuburan Timur) -> syncs words, 19 beats, and SFX cues."""
import difflib
import json
import os
import re
import subprocess
import sys

# Clean properly spelled Indonesian captions mapped 1-to-1 to Charon's spoken script
BEAT_TEXTS = [
    "Julukannya Ratu dari Timur. Tapi di lorong-lorong kapal VOC, orang menyebutnya kuburan orang Eropa.",
    "Kota itu bernama Batavia, cikal bakal Jakarta, dan ia dibangun di atas keputusan yang salah sejak hari pertama.",
    "Masalah pertama: sebuah kota yang dibakar. Pada tahun 1619, Jan Pieterszoon Coen, orang yang sama yang kemudian menghabisi Banda, membakar Jayakarta dan membangun kota baru di atasnya.",
    "Masalah kedua: ia menyalin Amsterdam. Kota di dataran rendah berawa, penuh kanal lurus dan rumah berjajar.",
    "Di Belanda yang dingin, kanal mengalirkan air segar.",
    "Di daerah tropis, kanal yang sama mengalir pelan, menggenang, dan menjadi sarang nyamuk.",
    "Masalah ketiga: gula. Pabrik-pabrik gula bermunculan di sekitar kota.",
    "Hutan ditebang, tanah terkikis ke sungai, dan lumpur menyumbat muara Ciliwung.",
    "Air makin sulit mengalir, rawa payau makin luas, dan nyamuk makin banyak.",
    "Masalah keempat: penyakit. Malaria, disentri, dan tifus menyebar, dan banyak pendatang Eropa meninggal dalam hitungan tahun setelah tiba.",
    "Saat itu belum ada yang tahu bahwa nyamuk penyebabnya. Mereka menyalahkan udara busuk dari rawa.",
    "Mereka tidak mati di medan perang. Mereka mati karena kota yang mereka bangun sendiri.",
    "Solusinya? Bukan memperbaiki kota.",
    "Di awal abad ke-19, para pejabat memilih meninggalkannya, pindah ke selatan, ke daerah yang lebih tinggi bernama Weltevreden.",
    "Batavia yang megah ditinggalkan, sementara kanal-kanalnya dibiarkan mengendap.",
    "Dan inilah ironi terakhirnya: masalah yang sama kini kembali.",
    "Jakarta menghadapi banjir tahunan, kanal tersumbat, dan tanah yang terus turun.",
    "Kota yang dulu dibangun untuk melawan alam, kini dihantam alam yang sama.",
    "Menurutmu, pelajaran apa yang gagal dipelajari Jakarta dari Batavia? Tulis jawabanmu di komentar.",
]

NUM_MAP = {
    "1619": ["seribu", "enam", "ratus", "sembilan", "belas"],
    "ke19": ["ke", "sembilan", "belas"],
    "kesembilan": ["ke", "sembilan"],
    "19": ["sembilan", "belas"],
    "voc": ["ve", "o", "ce"],
    "jan": ["yan"],
    "pieterszoon": ["piterson"],
    "coen": ["kun"],
    "weltevreden": ["feltefreden"],
}


def norm(tok: str) -> str:
    return re.sub(r"[^a-z0-9]", "", tok.lower())


def audio_duration(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        text=True,
    ).strip()
    return float(out)


def main():
    story_path = sys.argv[1] if len(sys.argv) > 1 else "public/story.json"
    pub_dir = os.path.dirname(os.path.abspath(story_path))
    story = json.load(open(story_path, encoding="utf-8"))
    vo_path = os.path.join(pub_dir, story["voice"])
    dur = round(audio_duration(vo_path), 2)

    from faster_whisper import WhisperModel

    print(f"Transcribing {vo_path} ({dur}s) with faster-whisper small (id, word_timestamps=True)...")
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(vo_path, language="id", word_timestamps=True, vad_filter=False)

    w_words = []
    for seg in segments:
        for w in seg.words or []:
            tok = norm(w.word)
            if tok:
                w_words.append({"tok": tok, "raw": w.word.strip(), "start": float(w.start), "end": float(w.end)})
    print(f"Whisper extracted {len(w_words)} words across 0.00s..{w_words[-1]['end']:.2f}s")

    script_words = []
    expanded_script = []
    for b_idx, line in enumerate(BEAT_TEXTS):
        for raw_w in line.split():
            s_idx = len(script_words)
            clean = raw_w.strip()
            nt = norm(clean)
            subs = NUM_MAP.get(nt, [nt])
            script_words.append({"w": clean, "beat": b_idx})
            for st in subs:
                expanded_script.append((s_idx, st))

    expanded_whisper = []
    for ww in w_words:
        subs = NUM_MAP.get(ww["tok"], [ww["tok"]])
        span = max(0.05, ww["end"] - ww["start"])
        for k, st in enumerate(subs):
            s0 = ww["start"] + span * (k / len(subs))
            s1 = ww["start"] + span * ((k + 1) / len(subs))
            expanded_whisper.append((s0, s1, st))

    seq_a = [x[1] for x in expanded_script]
    seq_b = [x[2] for x in expanded_whisper]
    sm = difflib.SequenceMatcher(None, seq_a, seq_b, autojunk=False)

    matched_times = [None] * len(expanded_script)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                matched_times[i1 + k] = (expanded_whisper[j1 + k][0], expanded_whisper[j1 + k][1])
        elif tag == "replace":
            t0 = expanded_whisper[j1][0] if j1 < len(expanded_whisper) else dur
            t1 = expanded_whisper[j2 - 1][1] if j2 > j1 else t0
            n = max(1, i2 - i1)
            for k in range(n):
                s0 = t0 + (t1 - t0) * (k / n)
                s1 = t0 + (t1 - t0) * ((k + 1) / n)
                matched_times[i1 + k] = (s0, s1)

    n_exp = len(matched_times)
    for i in range(n_exp):
        if matched_times[i] is not None:
            continue
        prev_t, prev_i = 0.0, -1
        for p in range(i - 1, -1, -1):
            if matched_times[p] is not None:
                prev_t, prev_i = matched_times[p][1], p
                break
        next_t, next_i = dur, n_exp
        for q in range(i + 1, n_exp):
            if matched_times[q] is not None:
                next_t, next_i = matched_times[q][0], q
                break
        f0 = (i - prev_i) / max(1, next_i - prev_i)
        f1 = (i + 1 - prev_i) / max(1, next_i - prev_i)
        matched_times[i] = (prev_t + (next_t - prev_t) * f0, prev_t + (next_t - prev_t) * f1)

    word_spans = {i: [1e9, -1.0] for i in range(len(script_words))}
    for exp_i, (s_idx, _) in enumerate(expanded_script):
        t0, t1 = matched_times[exp_i]
        word_spans[s_idx][0] = min(word_spans[s_idx][0], t0)
        word_spans[s_idx][1] = max(word_spans[s_idx][1], t1)

    aligned_words = []
    last_end = 0.0
    for i, sw in enumerate(script_words):
        t0 = max(last_end, round(word_spans[i][0], 3))
        t1 = max(t0 + 0.06, round(word_spans[i][1], 3))
        last_end = t0
        aligned_words.append({"w": sw["w"], "start": t0, "end": t1, "beat": sw["beat"]})

    beat_word_starts = []
    for b_idx in range(len(BEAT_TEXTS)):
        bws = [w for w in aligned_words if w["beat"] == b_idx]
        beat_word_starts.append(bws[0]["start"] if bws else 0.0)

    old_beats = story["beats"]
    assert len(old_beats) == len(BEAT_TEXTS), f"Beat count mismatch: {len(old_beats)} vs {len(BEAT_TEXTS)}"
    old_bounds = [(b["start"], b["end"]) for b in old_beats]

    new_bounds = []
    for i in range(len(old_beats)):
        if i == 0:
            s0 = 0.0
        else:
            prev_words = [w for w in aligned_words if w["beat"] == i - 1]
            prev_end = prev_words[-1]["end"] if prev_words else beat_word_starts[i]
            s0 = round((prev_end + beat_word_starts[i]) / 2.0, 2)
        new_bounds.append([s0, 0.0])
    for i in range(len(old_beats)):
        new_bounds[i][1] = new_bounds[i + 1][0] if i + 1 < len(old_beats) else dur

    for i, b in enumerate(old_beats):
        o0, o1 = old_bounds[i]
        n0, n1 = new_bounds[i]
        scale = (n1 - n0) / max(0.2, o1 - o0)
        b["start"] = n0
        b["end"] = n1
        for r in b.get("routes", []):
            if "t0" in r:
                r["t0"] = round(min(n1 - n0 - 0.3, r["t0"] * scale), 2)
            if "t1" in r:
                r["t1"] = round(min(n1 - n0 - 0.1, r["t1"] * scale), 2)
        for c in b.get("characters", []):
            if "moveStart" in c:
                c["moveStart"] = round(c["moveStart"] * scale, 2)
            if "moveEnd" in c:
                c["moveEnd"] = round(min(n1 - n0 - 0.1, c["moveEnd"] * scale), 2)
            for pa in c.get("poseAt", []):
                pa["t"] = round(min(n1 - n0 - 0.15, pa["t"] * scale), 2)
            if "bubble" in c:
                c["bubble"]["t"] = round(min(n1 - n0 - 0.5, c["bubble"]["t"] * scale), 2)

    for cue in story.get("sfx", []):
        ot = cue["t"]
        bi = len(old_bounds) - 1
        for i, (o0, o1) in enumerate(old_bounds):
            if o0 <= ot < o1:
                bi = i
                break
        o0, o1 = old_bounds[bi]
        n0, n1 = new_bounds[bi]
        frac = max(0.0, min(1.0, (ot - o0) / max(0.1, o1 - o0)))
        cue["t"] = round(n0 + frac * (n1 - n0), 2)

    story["durationSec"] = dur
    story["words"] = [{"w": w["w"], "start": w["start"], "end": w["end"]} for w in aligned_words]

    json.dump(story, open(story_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    json.dump(story["words"], open(os.path.join(pub_dir, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    print("=== CHARON BEAT SYNC TABLE (BATAVIA, KUBURAN TIMUR) ===")
    for i, b in enumerate(old_beats):
        print(f"Beat {i+1:02d}: {b['start']:6.2f}s - {b['end']:6.2f}s ({b['end']-b['start']:4.2f}s) | {BEAT_TEXTS[i][:56]}")
    print(f"Synced story.json durationSec={dur}s, {len(story['words'])} words, {len(story.get('sfx', []))} sfx cues.")


if __name__ == "__main__":
    main()
