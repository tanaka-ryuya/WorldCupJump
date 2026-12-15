// 旧テロップ old_Telops/worldcupjump/ToTop から migrate_to_telopkit.mjs で生成
export default {
  "telops": [
    {
      "name": "ToTop",
      "children": [
        {
          "type": "group",
          "name": "ToTop",
          "children": [
            {
              "type": "rect",
              "name": "rect1",
              "x": 1499.3,
              "y": 165.1,
              "w": 368.4,
              "h": 103.2,
              "fill": "#000000"
            },
            {
              "type": "text",
              "name": "text4",
              "text": "To Beat",
              "x": 1537.1,
              "y": 229.2,
              "w": 112.4,
              "h": 34.8,
              "font": "Noto Sans JP",
              "size": 24,
              "weight": "normal",
              "align": "center",
              "fit": "none",
              "fill": "#ffffff"
            },
            {
              "type": "text",
              "name": "text5",
              "text": "131.5",
              "x": 1623,
              "y": 231.9,
              "w": 109.9,
              "h": 34.8,
              "font": "Noto Sans JP",
              "size": 24,
              "weight": "normal",
              "align": "right",
              "fit": "shrink_x",
              "fill": "#ffffff",
              "key": "to_top_distance"
            },
            {
              "type": "text",
              "name": "text6",
              "text": "m",
              "x": 1743.8,
              "y": 232.1,
              "w": 22.4,
              "h": 34.8,
              "font": "Noto Sans JP",
              "size": 24,
              "weight": "normal",
              "align": "center",
              "fit": "none",
              "fill": "#ffffff"
            },
            {
              "type": "image",
              "name": "image1-70",
              "src": "assets/ToTop/img/wind.png",
              "x": 1500.4,
              "y": 170.7,
              "w": 356.5,
              "h": 53.9,
              "fit": "contain"
            },
            {
              "type": "rect",
              "name": "rect8",
              "x": 1781.9,
              "y": 167.4,
              "w": 80.1,
              "h": 63.6,
              "fill": {
                "angle": 90,
                "stops": [
                  [
                    0.379,
                    "#00000000"
                  ],
                  [
                    0.791,
                    "#000000"
                  ]
                ]
              }
            },
            {
              "type": "rect",
              "name": "rect8-0",
              "x": 1570.1,
              "y": 166.1,
              "w": 103.1,
              "h": 63.6,
              "fill": {
                "angle": 90,
                "stops": [
                  [
                    0.379,
                    "#00000000"
                  ],
                  [
                    0.791,
                    "#000000"
                  ]
                ]
              }
            },
            {
              "type": "rect",
              "name": "rect8-0-2",
              "x": 1501.6,
              "y": 166.6,
              "w": 86.1,
              "h": 63.6,
              "fill": {
                "angle": 90,
                "stops": [
                  [
                    0.209,
                    "#000000"
                  ],
                  [
                    0.621,
                    "#00000000"
                  ]
                ]
              }
            },
            {
              "type": "rect",
              "name": "rect8-0-2-9",
              "x": 1692.6,
              "y": 167.6,
              "w": 88.6,
              "h": 63.6,
              "fill": {
                "angle": 90,
                "stops": [
                  [
                    0.209,
                    "#000000"
                  ],
                  [
                    0.621,
                    "#00000000"
                  ]
                ]
              }
            },
            {
              "type": "image",
              "name": "image1-37",
              "src": "assets/ToTop/img/glay_signal.png",
              "x": 1804.3,
              "y": 228.6,
              "w": 37.8,
              "h": 34.8,
              "fit": "contain",
              "key": "signal"
            },
            {
              "type": "rect",
              "name": "rect13",
              "x": 1781,
              "y": 228,
              "w": 5,
              "h": 36.5,
              "fill": "#ffffff"
            },
            {
              "type": "text",
              "name": "text13",
              "visible": false,
              "text": "wind",
              "x": 1580.1,
              "y": 267.2,
              "w": 67.9,
              "h": 34.8,
              "font": "Noto Sans JP",
              "size": 24,
              "weight": "normal",
              "align": "right",
              "fit": "none",
              "fill": "#000000"
            },
            {
              "type": "text",
              "name": "text14",
              "visible": false,
              "text": "+3.0",
              "x": 1609.2,
              "y": 268.2,
              "w": 95.8,
              "h": 34.8,
              "font": "Noto Sans JP",
              "size": 24,
              "weight": "normal",
              "align": "right",
              "fit": "shrink_x",
              "fill": "#000000",
              "key": "wind"
            },
            {
              "type": "rect",
              "name": "mask1",
              "showIf": {
                "key": "wind",
                "op": "gte",
                "value": "0"
              },
              "x": 1504,
              "y": 169.5,
              "w": 143.5,
              "h": 55.5,
              "fill": "#000000"
            },
            {
              "type": "rect",
              "name": "mask2",
              "showIf": {
                "key": "wind",
                "op": "lte",
                "value": "0"
              },
              "x": 1709.1,
              "y": 170,
              "w": 154.4,
              "h": 52.5,
              "fill": "#000000"
            },
            {
              "type": "image",
              "name": "image1-7",
              "class": "mig-bob",
              "src": "assets/ToTop/img/jump.png",
              "x": 1637.5,
              "y": 142.4,
              "w": 109.8,
              "h": 109.8,
              "fit": "contain"
            }
          ],
          "class": "mig-root"
        }
      ],
      "css": "\n#player-container.in_animation .mig-root { transform-box: view-box; transform-origin: 1800px 170px; animation: migTwisterInUp 0.3s ease both; }\n#player-container.out_animation .mig-root { transform-box: view-box; transform-origin: 1860px 210px; animation: migSpaceOutRight 0.3s ease both; }\n@keyframes migTwisterInUp {\n  0%   { opacity: 0; scale: 0; rotate: 360deg; translate: 0 60px; }\n  30%  { opacity: 0.3; scale: 0; rotate: 360deg; translate: 0 60px; }\n  100% { opacity: 1; scale: 1; rotate: 0deg; translate: 0 0; }\n}\n@keyframes migSpaceOutRight {\n  0%   { opacity: 1; scale: 1; translate: 0 0; }\n  100% { opacity: 0; scale: 0.2; translate: 400px 0; }\n}\n/* @param --jump-bob-speed number 0.1..4 step 0.1 ジャンプ画像の上下ゆれ速度 */\n:root { --jump-bob-speed: 1; }\n#player-container .mig-bob { animation: migBob calc(2.1s / var(--jump-bob-speed)) ease-in-out infinite; }\n@keyframes migBob { 0%,100% { translate: 0 -5.6px; } 50% { translate: 0 5.6px; } }\n"
    }
  ],
  "samples": {
    "ToTop": [
      {
        "wind": "-2.0"
      }
    ]
  }
};
