// Ranking1st: 1回目ランキング (10位まで)
// 旧テロップを整理: 行はテンプレート1つを repeat、縦オートレイアウト。
// 行の背景は影の汚れた rank1base.png ではなく、きれいな ranking_bg.png を使う。
import { txt, img, BLUE } from "./_wcj.mjs";

const A = "assets/Ranking1st/img/";

export default {
  telops: [{
    name: "Ranking1st",
    children: [
      {
        type: "group", name: "タイトル", class: "slide",
        children: [
          img(A + "TopImage.png", { name: "タイトルロゴ", x: 290, y: 138, w: 1340, h: 114 }),
          img(A + "bgnav.png", { name: "項目見出し", x: 251, y: 264, w: 1417, h: 40 }),
        ],
      },
      {
        type: "group", name: "ランキングリスト", x: 250, y: 410,
        layout: { dir: "vertical", gap: 5 },
        repeat: { count: 10 },
        children: [{
          type: "group", name: "行{i}", class: "slide",
          showIf: { key: "_{i}_name", op: "not_empty" },
          children: [
            img(A + "ranking_bg.png", { name: "行背景", x: 0, y: 0, w: 1380, h: 53 }),
            txt({ name: "順位", key: "_{i}_rank", text: "{i}", x: 76, y: 2, w: 137, h: 60, size: 52.9,
              align: "center", color: BLUE, scale: [1.166, 0.857] }),
            img(A + "AUT.png", { name: "国旗", key: "_{i}_flagimage", x: 202.5, y: 4.6, w: 159.5, h: 43.5, fit: "contain" }),
            txt({ name: "名前", key: "_{i}_name", text: "M・ハマン", x: 389.4, y: 0.5, w: 450, h: 47, size: 39.6,
              color: "#000000", scale: [0.908, 1.101] }),
            txt({ name: "飛距離", key: "_{i}_first_distance", text: "139.5", x: 856, y: 1.9, w: 196, h: 51, size: 42, align: "right" }),
            txt({ name: "m", text: "m", x: 1058, y: 1.9, w: 34, h: 51, size: 42, fit: "none" }),
            txt({ name: "得点", key: "_{i}_first_point", text: "152.8", x: 1143.6, y: 1.9, w: 196, h: 51, size: 42 }),
          ],
        }],
      },
    ],
  }],
};
