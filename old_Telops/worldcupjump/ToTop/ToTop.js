/*This is javascriptfile for ToTop
*/
/**
 * テロップを表示する関数
 * @param {Object} rendarableObject - レンダリング可能なオブジェクト。
 */
function showTelop(rendarableObject) {
    // rendarableObjectがundefinedでない場合はupdateTelopを呼び出す
    if(rendarableObject!==undefined){
        updateTelop(rendarableObject);
    }
    // アニメーションコンテナの要素を取得
    const divElement = document.getElementById("ToTop");
    // 既存のクラスを全て削除
    divElement.classList.remove(...divElement.classList);
    // 次のフレームで"in_animation"クラスを追加
    requestAnimationFrame(() => {
        divElement.classList.add("in_animation");
        document.body.style.display = "block";
        const elements = document.querySelectorAll('tspan');
        elements.forEach(element => {
            fitTextToBox(element);
        });
        
    });
    const elementWithfitFPSto = document.querySelectorAll("[fitFPS-to]")
    //console.log(elementWithfitFPSto)
    elementWithfitFPSto.forEach(element=>{
        //console.log("kokomade")
        if(element){
            fitFPSToText(element)
            //console.log("fitFPSTOTEXT")
        }
    })
}

/**
 * テロップの内容を更新する関数
 * @param {Object} rendarableObject - レンダリング可能なオブジェクト。要素の内容を更新するために使用される。
 */
function updateTelop(rendarableObject) {
    console.log("updateTelop called");
    const elementsWithRefData = document.querySelectorAll('[key-exp]');
    // 各要素に対して処理を実行
    elementsWithRefData.forEach(element => {
        // 'key-exp'属性の値を取得
        var refDataValue = element.getAttribute('key-exp');
        // rendarableObjectから属性値に対応するオブジェクトを取得
        const obj = rendarableObject[refDataValue];
        if(obj || obj===""){
            if (element.tagName.toLowerCase() === 'img') {
                // element自体がimgタグの場合、src属性を更新
                element.src =  `${obj}`;
            } else if (element.tagName.toLowerCase() === 'image') {
                // element自体がimageタグの場合、src属性を更新
                element.setAttribute("xlink:href",  `${obj}`, "xlink:href");
            } else {
                // imgタグでない場合、要素の内容を更新
                element.innerHTML = `${obj}`;
                if(element.innerHTML ==""){
                   element.innerHTML =" ";
                }
            }
        }
    });
    const mask1 = document.getElementById("mask1")
    const mask2 = document.getElementById("mask2")
    if(Number(rendarableObject["wind"])<0){
        mask1.setAttribute("visibility","hidden")
        mask2.setAttribute("visibility","visible")
    }else if(Number(rendarableObject["wind"])>0){
        mask1.setAttribute("visibility","visible")
        mask2.setAttribute("visibility","hidden")
    }else{
        mask1.setAttribute("visibility","visible")
        mask2.setAttribute("visibility","visible")
    }
}

/**
 * テロップを非表示にする関数
 */
function hideTelop() {
    // アニメーションコンテナの要素を取得
    const divElement = document.getElementById("ToTop");
    // 既存のクラスを全て削除
    divElement.classList.remove(...divElement.classList);
    // アニメーションが終了したときに親ウィンドウに通知する
    divElement.addEventListener('animationend', function() {
        console.log("animationed");
        if (window.animationFinishedCallback) {
            window.animationFinishedCallback();
        }
    });
    // "out_animation"クラスを追加
    divElement.classList.add("out_animation");
}

function fitTextToBox(element) {
    fontFitTextToBox(element)
    scaleFitTextToBox(element)
}

function fontFitTextToBox(element){
    const fitToId = element.getAttribute('font-fit');
    if (!fitToId) {
        return;
    }
    const fitToElement = document.getElementById(fitToId);
    if (!fitToElement) {
        return;
    }
    const fitToBBox = fitToElement.getBBox();
    const boxWidth = fitToBBox.width;
    const boxHeight = fitToBBox.height;
    let fontSize = parseFloat(window.getComputedStyle(element).fontSize);
    if (isNaN(fontSize)) {
        fontSize = 100; // デフォルトの初期フォントサイズ
    }
    element.style.fontSize = fontSize + 'px';
    // テキストのサイズを測定
    let bbox = element.getBBox();
    // テキストがボックス内に収まるようにフォントサイズを調整
    while ((bbox.width > boxWidth || bbox.height > boxHeight) && fontSize > 1) {
        fontSize -= 1;
        element.style.fontSize = fontSize + 'px';
        bbox = element.getBBox();
    }
}

function scaleFitTextToBox(element) {
    element = element.parentElement;
    const fitToId = element.getAttribute('scale-fit');
    if (!fitToId) {
        return;
    }
    const fitToElement = document.getElementById(fitToId);
    if (!fitToElement) {
        return;
    }
    const fitToBBox = fitToElement.getBBox();
    const bbox = element.getBBox();

    if (fitToBBox.width < bbox.width) {
        const ratio = fitToBBox.width / bbox.width;

        // スケーリング前の中心位置
        const centerXBefore = bbox.x + bbox.width / 2;

        // スケーリング後の中心位置
        const centerXAfter = centerXBefore * ratio;

        // フィット対象の中心位置
        const fitToCenterX = fitToBBox.x + fitToBBox.width / 2;

        // deltaX を計算
        const deltaX = (fitToCenterX - centerXAfter) / ratio;

        // transform を適用
        element.setAttribute('transform', `scale(${ratio}, 1) translate(${deltaX}, 0)`);
    }
}

function fitFPSToText(element) {
    const fitFPSToId = element.getAttribute('fitfps-to');
    console.log(element)
    console.log(`fitFPSToId${fitFPSToId}`)
    if (!fitFPSToId) {
        return;
    }

    const fitFPSToElement = document.getElementById(fitFPSToId);
    if (!fitFPSToElement) {
        return;
    }
    //console.log("playvariableApng");
    //playvariableAPNG(element,fitFPSToElement)

    (async () => {
        const module = await import('./libapng.js');
        module.playvariableAPNG(element,fitFPSToElement)
    })();

}


/**
 * ページがトップレベルで読み込まれているかチェックする関数
 */
function IfLoadedAsTopLevel() {
    // ページがトップレベルで読み込まれているかを確認
    if (window.top == window.self) {
        // このページはトップレベルで読み込まれています
        const divElement = document.getElementById("ToTop");
        // テロップを表示
        showTelop();
        
        // キーボードが押されたらテロップを非表示にするイベントリスナーを追加
        document.addEventListener('keydown', function() {
            hideTelop();
        });

        console.log("This page Loaded on top level window");
    }
}
// DOMが完全に読み込まれた後にIfLoadedAsTopLevelを呼び出す
document.addEventListener("DOMContentLoaded", IfLoadedAsTopLevel);

function mapWindToRange(wind) {
    wind = Math.abs(wind)
    // windの範囲をクリップ
    if (wind <= 1) return 20;
    if (wind >= 5) return 70;
    
    // windが1～5の範囲にある場合、1～5を20～70にマッピング
    const minWind = 1;
    const maxWind = 5;
    const minMapped = 20;
    const maxMapped = 70;
  
    // 線形補間でマッピング
    return ((wind - minWind) / (maxWind - minWind)) * (maxMapped - minMapped) + minMapped;
  }

document.addEventListener("DOMContentLoaded", () => {
    const image = document.getElementById("image1-7");
    if (image) {
        const amplitude = 1.5; // 移動の振幅
        let frequency = 0.005; // 基本周波数
        let cfrequency = frequency;
        let lastTime = Date.now(); // アニメーション基準の開始時間
        let phaseOffset = 0; // サイン波の基準位相をリセット

        function moveSVGImage() {
            const elementWithfitFPSto = document.querySelectorAll("[fitFPS-to]");
            let fps = 60;
            let wind =0.0

            elementWithfitFPSto.forEach(element => {
                const fitFPSToId = element.getAttribute('fitfps-to');
                if (!fitFPSToId) return;

                const fitFPSToElement = document.getElementById(fitFPSToId);
                if (fitFPSToElement) {
                    wind = Number(fitFPSToElement.innerHTML);
                    const newFrequency = frequency * mapWindToRange(wind) / 60;

                    if (newFrequency !== cfrequency) {
                        // 周波数が変更された場合、現在の位置を基準としてリセット
                        const elapsedTime = (Date.now() - lastTime) * cfrequency;
                        phaseOffset += elapsedTime; // 前のサイクルを維持
                        cfrequency = newFrequency;
                        lastTime = Date.now(); // 新しい基準時間を設定
                    }
                }
            });

            const elapsedTime = (Date.now() - lastTime) * cfrequency + phaseOffset; // 継続する基準位相
            const yOffset = amplitude * Math.sin(elapsedTime);
            image.setAttribute("transform", `translate(0, ${yOffset})`);

            requestAnimationFrame(moveSVGImage); // 毎フレーム呼び出し
        }

        moveSVGImage(); // アニメーションを開始
    } else {
        console.error("Image element with ID 'image1-7' not found.");
    }
});