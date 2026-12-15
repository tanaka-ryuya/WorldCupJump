/*This is javascriptfile for OneShotStart1st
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
    const divElement = document.getElementById("OneShotStart1st");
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
            }

            const cs =document.getElementById("g14")
            if(rendarableObject["comment"]==""){
                cs.style.display="none";
            }else{
                cs.style.display="block";
            }
        }
         if(obj === "offset")
            {
               const s1 = document.getElementById("svg1");
               s1.style.transform = `translate(${0}px,${46}px)`;
            }
            else
            {
                 const s1 = document.getElementById("svg1");
               s1.style.transform = `translate(${0}px,${0}px)`;
            }
    });

    const elements = document.querySelectorAll('tspan');
        elements.forEach(element => {
            fitTextToBox(element);
        });
}

/**
 * テロップを非表示にする関数
 */
function hideTelop() {
    // アニメーションコンテナの要素を取得
    const divElement = document.getElementById("OneShotStart1st");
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

/**
 * ページがトップレベルで読み込まれているかチェックする関数
 */
function IfLoadedAsTopLevel() {
    // ページがトップレベルで読み込まれているかを確認
    if (window.top == window.self) {
        // このページはトップレベルで読み込まれています
        const divElement = document.getElementById("OneShotStart1st");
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
