/* This is javascriptfile for Ranking1st11to20
*/

/* =========================
 * Animation tuning (ここだけ触ればOK)
 * ========================= */
const ANIM = {
    durationMs: 0,      // スライド時間（ms）
    delayStepMs: 0,      // 行ごとのディレイ刻み（ms）
    easing: "ease"        // CSS easing
};

// スライド距離（元コードの 1920/90*25.4 を踏襲）
const SLIDE_OFFSET = 1920 / 90.0 * 25.4;

/**
 * 状態管理用フラグ
 */
let hasVisibleTelop = false;   // いま何か表示されているか
let isAnimating     = false;   // アウト / インアニメ中か
let pendingObject   = null;    // アニメ中に来た次のデータ（最後の1つだけ）

/* =========================
 * Animation helpers
 * ========================= */
function setTransition(item, enabled) {
    if (!enabled) {
        item.style.transition = "transform 0s";
        return;
    }
    item.style.transition = `transform ${ANIM.durationMs}ms ${ANIM.easing}`;
}

function stepDelay(index) {
    return index * ANIM.delayStepMs;
}

function maxDelayMs(itemCount) {
    // 最後の行の delay + duration
    return (Math.max(0, itemCount - 1) * ANIM.delayStepMs) + ANIM.durationMs;
}

/**
 * .slide 要素を取得し、もとの transform を data-base-transform に保存しておく
 */
function getSlideItems() {
    const items = document.querySelectorAll('.slide');
    items.forEach(item => {
        if (!item.hasAttribute('data-base-transform')) {
            item.setAttribute('data-base-transform', item.getAttribute('transform') || '');
        }
    });
    return items;
}

/**
 * 初回用：全部（ヘッダも含めて）右からスライドイン
 */
function animateInAll(callback) {
    const items = getSlideItems();

    // まず全部右に待機
    items.forEach(item => {
        const base = item.getAttribute('data-base-transform') || "";
        setTransition(item, false);
        item.setAttribute('transform', `${base} translate(${SLIDE_OFFSET}, 0)`);
    });

    requestAnimationFrame(() => {
        document.body.style.display = "block";

        const tspans = document.querySelectorAll('tspan');
        tspans.forEach(element => {
            fitTextToBox(element);
        });

        // 右から中央へ
        items.forEach((item, index) => {
            const base = item.getAttribute('data-base-transform') || "";
            setTimeout(() => {
                setTransition(item, true);
                item.setAttribute('transform', `${base} translate(0, 0)`);
            }, stepDelay(index));
        });

        setTimeout(() => {
            if (callback) callback();
        }, maxDelayMs(items.length));
    });
}

/**
 * 全ての .slide を左側へスライドアウトするアニメーション
 * hideTelop 用（元々の挙動を踏襲）
 */
function animateOutAll(callback) {
    const items = getSlideItems();

    items.forEach((item, index) => {
        const base = item.getAttribute('data-base-transform') || "";
        setTimeout(() => {
            setTransition(item, true);
            item.setAttribute('transform', `${base} translate(${-SLIDE_OFFSET}, 0)`);
        }, stepDelay(index));
    });

    setTimeout(() => {
        if (callback) callback();
    }, maxDelayMs(items.length));
}

/**
 * 古い行（ヘッダ以外）のクローンを作成して、「旧スライド」として前面に置く
 * 戻り値: { node, index } の配列
 */
function createOldBodyClones() {
    const items = getSlideItems();
    const clones = [];

    items.forEach((item, index) => {
        if (index === 0) {
            // ヘッダはクローンしない（固定）
            return;
        }
        const base = item.getAttribute('data-base-transform') || "";
        const clone = item.cloneNode(true);

        clone.classList.add('old-slide');
        clone.classList.remove('slide'); // 次回 getSlideItems に拾われないようにする
        clone.setAttribute('data-base-transform', base);
        setTransition(clone, false);
        clone.setAttribute('transform', `${base} translate(0, 0)`);

        // 元のアイテムの直前に挿入（重ねて表示）
        item.parentNode.insertBefore(clone, item);

        clones.push({ node: clone, index });
    });

    return clones;
}

/**
 * 「旧スライド（クローン）は左へ」「新スライド（本物）は右から入ってくる」
 * という押し出しアニメーションを、ヘッダ以外の行に対して行う
 */
function animateSwapPartialWithClones(clones, callback) {
    const newItems = getSlideItems();

    // まず新スライドの位置をセット（ヘッダは中央固定、下は右に待機）
    newItems.forEach((item, index) => {
        const base = item.getAttribute('data-base-transform') || "";
        setTransition(item, false);

        if (index === 0) {
            // ヘッダは常に中央に
            item.setAttribute('transform', `${base} translate(0, 0)`);
        } else {
            // 下の行は右側に待機
            item.setAttribute('transform', `${base} translate(${SLIDE_OFFSET}, 0)`);
        }
    });

    requestAnimationFrame(() => {
        document.body.style.display = "block";

        const tspans = document.querySelectorAll('tspan');
        tspans.forEach(element => {
            fitTextToBox(element);
        });

        // 新スライドを右から中央へ
        newItems.forEach((item, index) => {
            const base = item.getAttribute('data-base-transform') || "";
            if (index === 0) {
                // ヘッダはその場で固定
                setTransition(item, false);
                item.setAttribute('transform', `${base} translate(0, 0)`);
            } else {
                setTimeout(() => {
                    setTransition(item, true);
                    item.setAttribute('transform', `${base} translate(0, 0)`);
                }, stepDelay(index));
            }
        });

        // 旧スライド（クローン）を左へ押し出す
        clones.forEach(({ node, index }) => {
            const base = node.getAttribute('data-base-transform') || "";
            setTimeout(() => {
                setTransition(node, true);
                node.setAttribute('transform', `${base} translate(${-SLIDE_OFFSET}, 0)`);
            }, stepDelay(index));
        });

        setTimeout(() => {
            // クローンはアニメ終了後に削除
            clones.forEach(c => c.node.remove());
            if (callback) callback();
        }, maxDelayMs(newItems.length));
    });
}

/**
 * テロップを表示する関数（外部から最初に呼ばれる入口）
 * @param {Object} rendarableObject - レンダリング可能なオブジェクト。
 */
function showTelop(rendarableObject) {
    // 最初は showTelop から呼ばれる想定なので、ここから updateTelop をたたく
    if (rendarableObject !== undefined) {
        updateTelop(rendarableObject);
    } else {
        // テスト用に引数なしで呼ばれたときでも動くようにしておく
        updateTelop({});
    }
}

/**
 * テロップの内容を更新しつつ、
 * 初回: 全部スライドイン
 * 2回目以降:
 *   - ヘッダは固定
 *   - 下の行だけ「旧スライドを左へ、新スライドを右から」押し出しアニメ
 * まで面倒を見る本体関数
 * @param {Object} rendarableObject - レンダリング可能なオブジェクト。
 */
function updateTelop(rendarableObject) {
    console.log("updateTelop called");

    // すでにアウト/イン中なら、最後に来たデータだけキューしておく
    if (isAnimating) {
        pendingObject = rendarableObject;
        return;
    }

    isAnimating   = true;
    pendingObject = null;

    // 実際に DOM にデータを流し込む処理
    const applyDataAndFit = (obj) => {
        // ページ内の key-exp を全部取る
        const elementsWithRefData = document.querySelectorAll('[key-exp]');

        elementsWithRefData.forEach(element => {
            // ★ クローン(old-slide)の中は無視
            if (element.closest('.old-slide')) {
                return;
            }

            const refDataValue = element.getAttribute('key-exp');
            const value = obj[refDataValue];

            if (value || value === "") {
                if (element.tagName.toLowerCase() === 'img') {
                    element.src = `${value}`;
                } else if (element.tagName.toLowerCase() === 'image') {
                    element.setAttribute("xlink:href", `${value}`, "xlink:href");
                } else {
                    element.innerHTML = `${value}`;
                }
            }
        });

        // ★ 名前が空の行の .slide を非表示にする
        for (let i = 1; i <= 10; i++) {
            const nameKey = `_${i}_name`;
            const nameValue = obj[nameKey];

            // 名前用要素を探す（クローンは除外）
            const nameElem = Array.from(
                document.querySelectorAll(`[key-exp="${nameKey}"]`)
            ).find(el => !el.closest('.old-slide'));

            if (!nameElem) continue;

            const slide = nameElem.closest('.slide');
            if (!slide) continue;

            if (!nameValue) {
                // 名前が undefined / null / "" なら行ごと非表示
                slide.style.display = "none";
            } else {
                // 名前が入っているときは表示に戻す（前回非表示にしているかもなので）
                slide.style.display = "";
            }
        }

        const tspans = document.querySelectorAll('tspan');
        tspans.forEach(element => {
            if (element.closest('.old-slide')) return;
            fitTextToBox(element);
        });
    };

    const afterIn = () => {
        hasVisibleTelop = true;
        isAnimating = false;

        // アニメ中に次の updateTelop が来ていた場合、続けて切り替え
        if (pendingObject) {
            const next = pendingObject;
            pendingObject = null;
            updateTelop(next);
        }
    };

    if (!hasVisibleTelop) {
        // ★ 初回表示：全部スライドイン
        applyDataAndFit(rendarableObject);
        animateInAll(afterIn);
    } else {
        // ★ 2回目以降：
        // 旧データでクローンを作ってから、新データを本物に適用し、
        // クローンと本物を同時に動かして「押し出し」アニメにする
        const clones = createOldBodyClones();      // 旧スライド（ヘッダ以外）
        applyDataAndFit(rendarableObject);         // 本物 .slide に新データ適用
        animateSwapPartialWithClones(clones, afterIn);
    }
}

/**
 * テロップを非表示にする関数
 * 今表示されているスライドを「全部」スライドアウト（元挙動）
 */
function hideTelop() {
    if (!hasVisibleTelop || isAnimating) {
        // すでに消えている or アニメ中なら何もしない
        return;
    }

    isAnimating   = true;
    pendingObject = null;

    animateOutAll(() => {
        hasVisibleTelop = false;
        isAnimating = false;

        if (window.animationFinishedCallback) {
            window.animationFinishedCallback();
        }
    });
}

function fitTextToBox(element) {
    fontFitTextToBox(element);
    scaleFitTextToBox(element);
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
        const divElement = document.getElementById("Ranking1st11to20");

        // テスト時: showTelop を一度呼んでおく（中身は空オブジェクト）
        showTelop();

        // キーボードが押されたらテロップを非表示
        document.addEventListener('keydown', function() {
            hideTelop();
        });

        console.log("This page Loaded on top level window");
    }
}
// DOMが完全に読み込まれた後にIfLoadedAsTopLevelを呼び出す
document.addEventListener("DOMContentLoaded", IfLoadedAsTopLevel);
