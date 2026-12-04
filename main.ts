import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const intro = "7-day no-equipment desk-break plan. Daily at 10:30, exactly 4min: eyes 30s (look 20ft away 20s, blink 10x); posture 60s (sit tall, chin back 8x, squeeze shoulder blades 8x); focus 100s; breathe 50s: in 4s/out 6s x5. Go gently, pain-free; never bounce/force. Stop for pain/dizziness/numbness.";

const days = [
  "Day 1 neck: ear toward shoulder 20s/side, no pulling; turn head each way 15s, twice.",
  "Day 2 wrists: circle wrists 20s each way; spread fingers 5s/relax 5s x5; hold palms together, fingers up 10s.",
  "Day 3 back: hands on thighs, chest up 4s/round back 4s x10; turn torso each way 10s.",
  "Day 4 legs: hold chair lightly; march 40s, rise onto toes and lower 10x (30s); ankle circles 15s/foot.",
  "Day 5 shoulders: arms wide, squeeze shoulder blades 20s x2; roll shoulders back 30s; draw arm across chest 15s/side.",
  "Day 6 hips: seated, arch low back 3s/round it 3s x10; one leg straight, toes up; lean slightly forward, flat back, 20s/side.",
  "Day 7 reset: stand; reach arms overhead 20s; lean gently each way 15s; do it twice.",
];

const entry = [intro, ...days].join("\n");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
