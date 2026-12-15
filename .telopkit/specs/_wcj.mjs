// WorldCupJump の手書きスペック共通部品 (テロップではない)
// 旧テロップの見た目 (Noto Sans JP 太字、黒 78%、極細の縁) を揃えるための関数。

export const INK = "#000000c7";   // 旧データの文字色 (黒 78%)
export const BLUE = "#0000ffc7";  // 順位の青
export const WHITE = "#ffffffc7";

// 文字。y はベースライン基準ではなく箱の上端。
export function txt(o) {
  const { color = INK, edge = true, ...rest } = o;
  return {
    type: "text", font: "Noto Sans JP", weight: "bold", fit: "shrink_x", align: "left",
    fill: color,
    ...(edge ? { stroke: { color: color.length === 9 ? color : color + "c7", width: 0.19 } } : {}),
    ...rest,
  };
}

// 画像。src は spec からの相対パス
export const img = (src, o) => ({ type: "image", src, ...o });

// スキージャンプ: 5人の飛型点から最高点と最低点を1つずつ消す (旧 JS / STVCUP と同じ規則)
export function strikeIf(index) {
  return "(function(){var p=[judge_pointA,judge_pointB,judge_pointC,judge_pointD,judge_pointE];" +
    "if(p.some(function(v){return v===''||v==null;}))return false;" +
    "var n=p.map(Number),mn=n.indexOf(Math.min.apply(null,n)),mx=n.indexOf(Math.max.apply(null,n));" +
    `if(mn===mx)mx++;return mn===${index}||mx===${index};})()`;
}
