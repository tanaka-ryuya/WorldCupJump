// OneShotResult1st: 1回目ワンショット結果
// 旧テロップを整理: ジャッジ欄・WIND・GATE を表示 (旧データでは非表示)、ジャッジ欄はオートレイアウト。
import { txt, img, BLUE } from "./_wcj.mjs";
import { sidePanels } from "./_oneshot_result.mjs";

const A = "assets/OneShotResult1st/img/";

export default {
  telops: [{
    name: "OneShotResult1st",
    children: [
      ...sidePanels(A),
      {
        type: "group", name: "結果バー",
        children: [
          img(A + "【72px】1回目 1shot リザルト_中間サイズ.png", { name: "バー背景", x: 128, y: 921, w: 1800, h: 72 }),
          txt({ name: "bibid", key: "bibid", text: "49", x: 491.3, y: 925.5, w: 60, h: 61, size: 42, color: "#1a1a1ac7" }),
          img(A + "AUT.png", { name: "flagimage", key: "flagimage", x: 562.7, y: 928, w: 159.5, h: 43.5, fit: "contain" }),
          txt({ name: "name", key: "name", text: "M・ハマン", x: 742.8, y: 926.6, w: 473, h: 52, size: 36, color: "#000000" }),
          txt({ name: "first_distance", key: "first_distance", text: "139.5", x: 1258.1, y: 925.7, w: 117, h: 61, size: 42 }),
          txt({ name: "m", text: "m", x: 1375.5, y: 923.7, w: 40, h: 61, size: 42, fit: "none" }),
          txt({ name: "ranking", key: "ranking", text: "10", x: 1458.5, y: 925.7, w: 70, h: 61, size: 42, color: BLUE }),
          txt({ name: "first_point", key: "first_point", text: "152.8", x: 1592.9, y: 927.1, w: 196, h: 61, size: 42 }),
        ],
      },
    ],
  }],
  samples: { OneShotResult1st: [
    { wind_factor: "-1.2", gate_factor: "4.3", judge_pointA: "17.5", judge_pointB: "18.0", judge_pointC: "17.0", judge_pointD: "17.5", judge_pointE: "16.5" },
    { wind_factor: "", gate_factor: "0", name: "ステファン・クラフトマイヤーホーファー" },
  ] },
};
