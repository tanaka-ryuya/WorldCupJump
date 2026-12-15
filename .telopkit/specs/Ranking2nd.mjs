// Ranking2nd: 2回目ランキング (10位まで)
// 旧テロップを整理: 行はテンプレート1つを repeat、縦オートレイアウト。
// 行の背景は影の汚れた「ランク2回目用板*.png」ではなく、きれいな rankingbg2.png を使う。
import { txt, img, BLUE } from "./_wcj.mjs";

const A = "assets/Ranking2nd/img/";

export default {
  telops: [{
    name: "Ranking2nd",
    children: [
      {
        type: "group", name: "タイトル", class: "slide",
        children: [
          img(A + "TopImage.png", { name: "タイトルロゴ", x: 291, y: 138, w: 1340, h: 114 }),
          img(A + "bgnav.png", { name: "項目見出し", x: 252, y: 265, w: 1417, h: 40 }),
        ],
      },
      {
        type: "group", name: "ランキングリスト", x: 212, y: 404,
        layout: { dir: "vertical", gap: 5 },
        repeat: { count: 10 },
        children: [{
          type: "group", name: "行{i}", class: "slide",
          showIf: { key: "_{i}_name", op: "not_empty" },
          children: [
            img(A + "rankingbg2.png", { name: "行背景", x: 0, y: 0, w: 1511, h: 53 }),
            txt({ name: "順位", key: "_{i}_rank", text: "{i}", x: 57.4, y: 1.9, w: 136, h: 55, size: 52.8,
              weight: "normal", align: "center", color: BLUE, scale: [1.078, 0.928] }),
            img(A + "AUT.png", { name: "国旗", key: "_{i}_flagimage", x: 214.4, y: 6.1, w: 159.5, h: 43.5, fit: "contain" }),
            txt({ name: "名前", key: "_{i}_name", text: "M・ハマン", x: 453.7, y: 4.5, w: 410, h: 46, size: 37.7,
              color: "#000000", scale: [0.958, 1.044] }),
            txt({ name: "1回目飛距離", key: "_{i}_first_distance", text: "139.5", x: 868, y: 5.5, w: 178, h: 47, size: 38.3, align: "right" }),
            txt({ name: "2回目飛距離", key: "_{i}_second_distance", text: "139.5", x: 1012, y: 5.5, w: 178, h: 47, size: 38.3, align: "right" }),
            txt({ name: "合計得点", key: "_{i}_total_point", text: "152.8", x: 1247.3, y: 3.7, w: 197, h: 49, size: 42.3 }),
          ],
        }],
      },
    ],
  }],
};
