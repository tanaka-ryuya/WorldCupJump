// 旧テロップ old_Telops/worldcupjump/Safety95percent から migrate_to_telopkit.mjs で生成
export default {
  "telops": [
    {
      "name": "Safety95percent",
      "children": [
        {
          "type": "group",
          "name": "Safety95percent",
          "children": [
            {
              "type": "rect",
              "name": "rect3",
              "x": 48.5,
              "y": 27.5,
              "w": 1822.9,
              "h": 1024.9,
              "fill": null,
              "stroke": {
                "color": "#52eb29",
                "width": 3
              }
            }
          ],
          "class": "mig-root"
        }
      ],
      "css": "\n#player-container.in_animation .mig-root { transform-box: view-box; transform-origin: 960px 540px; animation: migSwashIn 1s ease both; }\n#player-container.out_animation .mig-root { transform-box: view-box; transform-origin: 960px 540px; animation: migSwashOut 1s ease both; }\n@keyframes migSwashIn { 0% { opacity: 0; scale: 0; } 90% { opacity: 1; scale: 0.9; } 100% { opacity: 1; scale: 1; } }\n@keyframes migSwashOut { 0% { opacity: 1; scale: 1; } 80% { opacity: 1; scale: 0.9; } 100% { opacity: 0; scale: 0; } }\n"
    }
  ]
};
