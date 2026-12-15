// 旧テロップ old_Telops/worldcupjump/OneShotStart1stFace から migrate_to_telopkit.mjs で生成
export default {
  "telops": [
    {
      "name": "OneShotStart1stFace",
      "children": [
        {
          "type": "group",
          "name": "OneShotStart1stFace",
          "children": [
            {
              "type": "group",
              "name": "g23",
              "showIf": {
                "key": "comment",
                "op": "not_empty"
              },
              "children": [
                {
                  "type": "image",
                  "name": "bg_comment",
                  "src": "assets/OneShotStart1stFace/img/1shot_下パーツ.png",
                  "x": 140.1,
                  "y": 996.7,
                  "w": 859,
                  "h": 63
                },
                {
                  "type": "text",
                  "name": "comment",
                  "text": "2015 世界Jr団体銀",
                  "x": 244,
                  "y": 1007.5,
                  "w": 694.1,
                  "h": 40.6,
                  "font": "Noto Sans JP",
                  "size": 28,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000",
                  "key": "comment",
                  "stroke": {
                    "color": "#000000",
                    "width": 0.189
                  }
                }
              ]
            },
            {
              "type": "group",
              "name": "g21",
              "children": [
                {
                  "type": "image",
                  "name": "bg_name",
                  "src": "assets/OneShotStart1stFace/img/1shot_下パーツ_中間サイズ.png",
                  "x": 48.7,
                  "y": 950.3,
                  "w": 950,
                  "h": 63
                },
                {
                  "type": "image",
                  "name": "flagimage",
                  "src": "assets/OneShotStart1stFace/img/AUT.png",
                  "x": 201.8,
                  "y": 952.9,
                  "w": 159.5,
                  "h": 43.5,
                  "fit": "contain",
                  "key": "flagimage"
                },
                {
                  "type": "text",
                  "name": "bibid",
                  "text": "49",
                  "x": 134.5,
                  "y": 952.4,
                  "w": 133.3,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000c7",
                  "key": "bibid",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "image",
                  "name": "faceimage",
                  "src": "assets/OneShotStart1stFace/img/Ａ・ウアラウプ.png",
                  "x": 53.7,
                  "y": 721.7,
                  "w": 230.7,
                  "h": 231,
                  "fit": "contain",
                  "key": "face_image"
                },
                {
                  "type": "text",
                  "name": "text2",
                  "text": "M・ハマン",
                  "x": 374,
                  "y": 956.5,
                  "w": 564.6,
                  "h": 52.2,
                  "font": "Noto Sans JP",
                  "size": 36,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000",
                  "key": "name",
                  "stroke": {
                    "color": "#000000",
                    "width": 0.189
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "samples": {
    "OneShotStart1stFace": [
      {
        "comment": ""
      }
    ]
  }
};
