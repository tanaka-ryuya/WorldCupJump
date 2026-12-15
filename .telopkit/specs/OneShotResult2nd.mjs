// OneShotResult2nd: 2回目ワンショット結果
// 旧テロップを整理: ジャッジ欄・WIND・GATE を表示 (旧データでは非表示)、ジャッジ欄はオートレイアウト。
// 旧データで非表示だった別デザインのバー (【72px】2回目 1shot リザルト.png) は重なるだけなので外した。
import { txt, img, BLUE } from "./_wcj.mjs";
import { sidePanels } from "./_oneshot_result.mjs";

const A = "assets/OneShotResult2nd/img/";

export default {
  telops: [{
    name: "OneShotResult2nd",
    children: [
      ...sidePanels(A),
      {
        type: "group", name: "結果バー",
        children: [
          img(A + "【72px】2回目 1shot リザルト_中間サイズ.png", { name: "バー背景", x: 121.7, y: 921.9, w: 1800, h: 72 }),
          txt({ name: "bibid", key: "bibid", text: "49", x: 368.4, y: 926.6, w: 60, h: 61, size: 42, color: "#1a1a1ac7" }),
          img(A + "AUT.png", { name: "flagimage", key: "flagimage", x: 440.1, y: 928.3, w: 159.5, h: 43.5, fit: "contain" }),
          txt({ name: "name", key: "name", text: "M・ハマン", x: 619.9, y: 928.7, w: 425, h: 52, size: 36, color: "#000000" }),
          txt({ name: "first_distance", key: "first_distance", text: "139.5", x: 1095.2, y: 925.8, w: 117, h: 61, size: 42 }),
          txt({ name: "m1", text: "m", x: 1212.5, y: 924.8, w: 40, h: 61, size: 42, fit: "none" }),
          txt({ name: "second_distance", key: "second_distance", text: "139.5", x: 1282.4, y: 925.4, w: 117, h: 61, size: 42 }),
          txt({ name: "m2", text: "m", x: 1400.7, y: 925.8, w: 40, h: 61, size: 42, fit: "none" }),
          txt({ name: "ranking", key: "ranking", text: "10", x: 1479.1, y: 926.3, w: 70, h: 61, size: 42, color: BLUE }),
          txt({ name: "first_point", key: "first_point", text: "152.8", x: 1602.8, y: 926.4, w: 196, h: 61, size: 42 }),
        ],
      },
    ],
  }],
  samples: { OneShotResult2nd: [
    { wind_factor: "0.8", gate_factor: "-2.1", judge_pointA: "18.5", judge_pointB: "18.0", judge_pointC: "18.5", judge_pointD: "19.0", judge_pointE: "18.0" },
  ] },
};
