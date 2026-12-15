// APNGライブラリをインポート
import APNG from "./apng-js.js";



export async function playvariableAPNG(element,fitToFPSElement){
    var fps = Number(fitToFPSElement.innerHTML)
    const apngpath = element.getAttribute("xlink:href")
    loadAPNG(apngpath,element,fitToFPSElement)
}


// APNG画像を読み込み、キャンバスに描画する関数
async function loadAPNG(apngpath,element,fitToFPSElement) {
  try {
    // APNGファイルをフェッチし、バッファ形式で取得
    const canvas =document.createElement("canvas")
    
    const response = await fetch(apngpath);
    const buffer = await response.arrayBuffer();

    // バッファを解析してAPNGオブジェクトを生成
    const apng = await APNG.default(buffer);

    // APNGオブジェクトがエラーである場合は、ログにエラーを表示
    if (apng instanceof Error) {
      console.error('APNGのパースに失敗:', apng);
      return;
    }

    console.log('APNG:', apng); // 読み込んだAPNGオブジェクトをコンソールに表示

    // キャンバスの幅と高さをAPNG画像に合わせて設定
    canvas.width = apng.width;
    canvas.height = apng.height;

    // すべてのフレームの画像を準備
    await apng.createImages();

    // APNGの再生を開始
    playAPNG(apng,canvas,element,fitToFPSElement);
  } catch (error) {
    console.error('APNGのロード中にエラーが発生しました:', error);
  }
}

function mapWindToRange(wind) {
  wind = Math.abs(wind)
  // windの範囲をクリップ
  if (wind <= 0.5) return 20;
  if (wind >= 2) return 70;
  
  // windが1～5の範囲にある場合、1～5を20～70にマッピング
  const minWind = 0.5;
  const maxWind = 2;
  const minMapped = 20;
  const maxMapped = 70;

  // 線形補間でマッピング
  return ((wind - minWind) / (maxWind - minWind)) * (maxMapped - minMapped) + minMapped;
}

// APNGの再生を制御する関数
function playAPNG(apng,canvas,element,fitToFPSElement) {
  let frameIndex = 0; // 現在のフレームインデックスを初期化
  let lastTimestamp = performance.now(); // 前回のフレーム描画時刻を取得
  const ctx = canvas.getContext("2d");
  window.fitToFPSElement=fitToFPSElement
  // 各フレームを描画するための関数
  function renderFrame(timestamp) {
    const wind = Math.abs(Number(window.fitToFPSElement.innerHTML)); // スライダーからFPS値を取得
    const fps =mapWindToRange(wind)
    const delay = 1000/fps; // フレーム間の遅延時間（ミリ秒単位）

    // 現在の時刻と前回のフレーム描画時刻の差が遅延時間を超えたかチェック
    if (timestamp - lastTimestamp >= delay) {
      const frame = apng.frames[frameIndex]; // 現在のフレームを取得

      // 前のフレームをキャンバスからクリア
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 現在のフレームをキャンバスに描画
      ctx.drawImage(
        frame.imageElement, // フレーム画像
        frame.left,          // フレームの左位置
        frame.top,           // フレームの上位置
        frame.width,         // フレームの幅
        frame.height         // フレームの高さ
      );
      if(Number(window.fitToFPSElement.innerHTML) <= -2.4 || Number(window.fitToFPSElement.innerHTML >=3.0)){
        ctx.globalCompositeOperation = "source-atop"; // 元の画像のアルファ値を保持
        ctx.fillStyle = "rgba(255, 0, 0, 1)"; // 赤色（アルファ値1で透明度は変更しない）
        ctx.fillRect(
          frame.left,          // フレームの左位置
          frame.top,           // フレームの上位置
          frame.width,         // フレームの幅
          frame.height         // フレームの高さ
        );
        
        ctx.globalCompositeOperation = "source-over";
        
      }
      element.setAttribute("xlink:href",canvas.toDataURL())
      // 次のフレームに進む。最後のフレームに到達したら最初に戻る
      frameIndex = (frameIndex + 1) % apng.frames.length;
      lastTimestamp = timestamp; // 現在の時刻を記録
    }

    // 次のアニメーションフレームを要求
    requestAnimationFrame(renderFrame);
  }

  // アニメーションの最初のフレームを要求
  requestAnimationFrame(renderFrame);
}

// APNG画像のロードを開始
//loadAPNG();