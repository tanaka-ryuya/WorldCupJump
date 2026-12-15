/*This is javascriptfile for 1ShotResult1st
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
    const divElement = document.getElementById("OneShotResult1st");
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
    var allpoint =rendarableObject["judge_pointA"]!="" && rendarableObject["judge_pointB"]!="" && rendarableObject["judge_pointC"]!="" && rendarableObject["judge_pointD"]!="" && rendarableObject["judge_pointE"]!=""
    if(allpoint){
        var pointA = Number(rendarableObject["judge_pointA"])
        var pointB = Number(rendarableObject["judge_pointB"])
        var pointC = Number(rendarableObject["judge_pointC"])
        var pointD = Number(rendarableObject["judge_pointD"])
        var pointE = Number(rendarableObject["judge_pointE"])
        var numbers = [pointA,pointB,pointC,pointD,pointE]
        var min = Math.min(pointA,pointB,pointC,pointD,pointE)
        var max = Math.max(pointA,pointB,pointC,pointD,pointE)
        var minIndex = numbers.indexOf(min)
        var maxIndex = numbers.indexOf(max)
        if (minIndex == maxIndex){maxIndex =maxIndex+1}
    }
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
        }
        /*
        if(refDataValue=="getebg"){
            var ob = rendarableObject[refDataValue];
            if(ob){
                if(Number(rendarableObject["gate_factor"])==0){
                    element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href");
                }else if((Number(rendarableObject["gate_factor"])>0)){
                    element.setAttribute("xlink:href",  `img/blue.png`, "xlink:href");
                }else if((Number(rendarableObject["gate_factor"])<0)){
                    element.setAttribute("xlink:href",  `img/red.png`, "xlink:href");
                }else{

                }
            }
        }
        if(refDataValue=="gate_factor"){
            var ob = rendarableObject[refDataValue];
            if(ob){
                if(Number(rendarableObject["gate_factor"])==0){
                    element.innerHTML = ``;
                }
            }
        }
        if(refDataValue=="gate_title"){
            var ob = rendarableObject[refDataValue];
            if(ob){
                if(Number(rendarableObject["gate_factor"])==0){
                    element.innerHTML = ``;
                }
            }
        }
        if(refDataValue=="windbg"){
            var ob = rendarableObject[refDataValue];
            if(ob){
                
                const cs =document.getElementById("g24")
                
                if(Number(rendarableObject["wind_factor"])==0){
                    element.setAttribute("xlink:href",  `img/green.png`, "xlink:href");
                }else if((Number(rendarableObject["wind_factor"])>0)){
                    element.setAttribute("xlink:href",  `img/blue.png`, "xlink:href");
                }else if((Number(rendarableObject["wind_factor"])<0)){
                    element.setAttribute("xlink:href",  `img/red.png`, "xlink:href");
                }else{

                }

                if(rendarableObject["wind_factor"]==""){
                    cs.style.display="none";
                }else{
                    cs.style.display="block";
                }
                
            }
        }
        
        switch(refDataValue){
            case "strikethroughA":
                element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href")
                if(allpoint){
                    if(minIndex == 0){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                    if(maxIndex == 0){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                }
                break;
            case "strikethroughB":
                element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href")
                if(allpoint){
                    if(minIndex == 1){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                    if(maxIndex == 1){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                }
                break;
            case "strikethroughC":
                element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href")
                if(allpoint){
                    if(minIndex == 2){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                    if(maxIndex == 2){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                }
                break;
            case "strikethroughD":
                element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href")
                if(allpoint){
                    if(minIndex == 3){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                    if(maxIndex == 3){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                }
                break;
            case "strikethroughE":
                element.setAttribute("xlink:href",  `img/dummy.png`, "xlink:href")
                if(allpoint){
                    if(minIndex == 4){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                    if(maxIndex == 4){console.log("on");element.setAttribute("xlink:href",  `img/ビットマップ.png`, "xlink:href");}
                }
                break;
        }*/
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
    const divElement = document.getElementById("OneShotResult1st");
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
        const divElement = document.getElementById("OneShotResult1st");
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