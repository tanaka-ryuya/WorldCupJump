// プロジェクト全体 (全テロップ) をまとめるスペック。テロップを削除・統合したときに
//   node .telopkit/telopkit.mjs build .telopkit/specs/_project.mjs --out <一時フォルダ>
// で丸ごと作り直すために使う。普段の修正は各テロップのスペックを push すればよい。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const files = fs.readdirSync(here).filter((f) => f.endsWith(".mjs") && !f.startsWith("_")).sort();
const telops = [];
const samples = {};
for (const f of files) {
  const spec = (await import("./" + f)).default;
  telops.push(...spec.telops);
  Object.assign(samples, spec.samples || {});
}

export default { title: "WorldCupJump", telops, samples };
