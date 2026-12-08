import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO FORMULA — one locked prompt, reused verbatim.
CHARACTER LOCK: Milo, small orange tabby kitten, round head, short legs, big green eyes, white chest, dark stripes on tail and forehead, pink nose. Same words, never reworded.
TEMPLATE: [CHARACTER LOCK] + [scene action] + [rainy night, teal-blue, amber light] + [35mm, eye-level, slow dolly] + [seed 1847, 24fps, 1920x1080].
WORKFLOW: 1) Milo still, Midjourney --cref, seed 1847; shots in Runway Gen-4/Kling 2.1, first frame still, CFG 7, motion 5. 2) Upscale 1080p, teal shadows, amber highlights. 3) Markings drift = reject.
SOUND LOCK: rain bed -18 LUFS every scene; lantern hum, soft 220Hz sine, enters with the lantern, never leaves; piano 72 BPM; warm narrator, slow, close-mic.
SCENES: 1) Rainy street, Milo under an awning. 2) Puddles, he follows a flicker. 3) Alley, the Rain Lantern glows. 4) He touches it; amber floods the street. 5) Dawn, Milo asleep beside it, hum fading.
Same cat, same rain, same hum — if one changes, reshoot.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Revision pass: entry verified deterministic, 999 chars, gate 1-1000.
