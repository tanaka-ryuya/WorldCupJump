// 旧テロップ old_Telops/worldcupjump/OneShotStart2nd から migrate_to_telopkit.mjs で生成
export default {
  "telops": [
    {
      "name": "OneShotStart2nd",
      "children": [
        {
          "type": "group",
          "name": "OneShotStart2nd_offset",
          "children": [
            {
              "type": "group",
              "name": "g20",
              "children": [
                {
                  "type": "image",
                  "name": "bg_comment-97-7",
                  "src": "assets/OneShotStart2nd/img/1shot_下パーツ.png",
                  "x": 102.1,
                  "y": 931.4,
                  "w": 859,
                  "h": 63
                },
                {
                  "type": "text",
                  "name": "comment-67-9",
                  "text": "2015 世界Jr団体銀",
                  "x": 254.6,
                  "y": 942,
                  "w": 639.1,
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
              "name": "g19",
              "children": [
                {
                  "type": "image",
                  "name": "image1-2",
                  "src": "assets/OneShotStart2nd/img/2回目1shot_上パーツ中間サイズ.png",
                  "x": 0.6,
                  "y": 826.1,
                  "w": 1050,
                  "h": 122.5
                },
                {
                  "type": "text",
                  "name": "meter-7",
                  "text": "m",
                  "x": 452.3,
                  "y": 881.1,
                  "w": 40,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "none",
                  "fill": "#000000c7",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "image",
                  "name": "flagimage-0-5",
                  "src": "assets/OneShotStart2nd/img/AUT.png",
                  "x": 196.8,
                  "y": 831.6,
                  "w": 159.5,
                  "h": 43.5,
                  "fit": "contain",
                  "key": "flagimage"
                },
                {
                  "type": "text",
                  "name": "bibid-6-4",
                  "text": "49",
                  "x": 129.4,
                  "y": 831.1,
                  "w": 133.3,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#1a1a1ac7",
                  "key": "bibid",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "name-7-8",
                  "text": "M・ハマン",
                  "x": 370.9,
                  "y": 834.2,
                  "w": 592.6,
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
                },
                {
                  "type": "text",
                  "name": "ranking-1",
                  "text": "10",
                  "x": 128.9,
                  "y": 881.1,
                  "w": 133.3,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#0000ffc7",
                  "key": "ranking",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "first_distance",
                  "text": "139.5",
                  "x": 327.9,
                  "y": 883.1,
                  "w": 195.6,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000c7",
                  "key": "first_distance",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "first_point",
                  "text": "152.8",
                  "x": 568.9,
                  "y": 884.1,
                  "w": 195.6,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000c7",
                  "key": "first_point",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                }
              ]
            },
            {
              "type": "text",
              "name": "text12",
              "visible": false,
              "text": "Offset",
              "x": 297.5,
              "y": 692.9,
              "w": 332.1,
              "h": 88.7,
              "font": "Noto Sans JP",
              "size": 61.2,
              "weight": "normal",
              "align": "left",
              "fit": "shrink_x",
              "fill": "#000000",
              "key": "offset",
              "scale": [
                0.929,
                1.077
              ]
            }
          ],
          "y": 46,
          "showIf": {
            "key": "offset",
            "op": "equals",
            "value": "offset"
          }
        },
        {
          "type": "group",
          "name": "OneShotStart2nd",
          "children": [
            {
              "type": "group",
              "name": "g20",
              "children": [
                {
                  "type": "image",
                  "name": "bg_comment-97-7",
                  "src": "assets/OneShotStart2nd/img/1shot_下パーツ.png",
                  "x": 102.1,
                  "y": 931.4,
                  "w": 859,
                  "h": 63
                },
                {
                  "type": "text",
                  "name": "comment-67-9",
                  "text": "2015 世界Jr団体銀",
                  "x": 254.6,
                  "y": 942,
                  "w": 639.1,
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
              "name": "g19",
              "children": [
                {
                  "type": "image",
                  "name": "image1-2",
                  "src": "assets/OneShotStart2nd/img/2回目1shot_上パーツ中間サイズ.png",
                  "x": 0.6,
                  "y": 826.1,
                  "w": 1050,
                  "h": 122.5
                },
                {
                  "type": "text",
                  "name": "meter-7",
                  "text": "m",
                  "x": 452.3,
                  "y": 881.1,
                  "w": 40,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "none",
                  "fill": "#000000c7",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "image",
                  "name": "flagimage-0-5",
                  "src": "assets/OneShotStart2nd/img/AUT.png",
                  "x": 196.8,
                  "y": 831.6,
                  "w": 159.5,
                  "h": 43.5,
                  "fit": "contain",
                  "key": "flagimage"
                },
                {
                  "type": "text",
                  "name": "bibid-6-4",
                  "text": "49",
                  "x": 129.4,
                  "y": 831.1,
                  "w": 133.3,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#1a1a1ac7",
                  "key": "bibid",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "name-7-8",
                  "text": "M・ハマン",
                  "x": 370.9,
                  "y": 834.2,
                  "w": 592.6,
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
                },
                {
                  "type": "text",
                  "name": "ranking-1",
                  "text": "10",
                  "x": 128.9,
                  "y": 881.1,
                  "w": 133.3,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#0000ffc7",
                  "key": "ranking",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "first_distance",
                  "text": "139.5",
                  "x": 327.9,
                  "y": 883.1,
                  "w": 195.6,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000c7",
                  "key": "first_distance",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                },
                {
                  "type": "text",
                  "name": "first_point",
                  "text": "152.8",
                  "x": 568.9,
                  "y": 884.1,
                  "w": 195.6,
                  "h": 60.9,
                  "font": "Noto Sans JP",
                  "size": 42,
                  "weight": "bold",
                  "align": "left",
                  "fit": "shrink_x",
                  "fill": "#000000c7",
                  "key": "first_point",
                  "stroke": {
                    "color": "#000000c7",
                    "width": 0.189
                  }
                }
              ]
            },
            {
              "type": "text",
              "name": "text12",
              "visible": false,
              "text": "Offset",
              "x": 297.5,
              "y": 692.9,
              "w": 332.1,
              "h": 88.7,
              "font": "Noto Sans JP",
              "size": 61.2,
              "weight": "normal",
              "align": "left",
              "fit": "shrink_x",
              "fill": "#000000",
              "key": "offset",
              "scale": [
                0.929,
                1.077
              ]
            }
          ],
          "showIf": {
            "key": "offset",
            "op": "not_equals",
            "value": "offset"
          }
        }
      ]
    }
  ]
};
