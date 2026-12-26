/* 背景动态圆点：按窗口面积增减数量，速度随窗口宽度缩放 */
(function () {
    const container = document.getElementById('dots-container');
    if (!container) return;

    const SIZE = 5;
    const AREA_PER_DOT = 4500;   // 每颗圆点负责的面积(px²)
    const MIN_DOTS = 50;
    const MAX_DOTS = 500;
    const BASE_W = 1440;         // 速度基准宽度

    const rand = (min, max) => Math.random() * (max - min) + min;
    const speedScale = (w) => Math.min(2.2, Math.max(0.4, w / BASE_W));

    let viewW = innerWidth;
    let viewH = innerHeight;
    const rangeW = () => Math.max(viewW - SIZE, 0);
    const rangeH = () => Math.max(viewH - SIZE, 0);

    function randomSpeed() {
        const s = speedScale(viewW);
        return rand(0.3 * s, 1.5 * s);
    }

    const dots = [];

    function addDot() {
        const el = document.createElement('div');
        el.className = 'bg_dot';
        const d = {
            el,
            x: rand(0, rangeW()),
            y: rand(0, rangeH()),
            vx: rand(-1, 1),
            vy: rand(-1, 1),
            speed: randomSpeed()
        };
        el.style.transform = `translate3d(${d.x}px,${d.y}px,0)`;
        dots.push(d);
        return el;
    }

    function syncCount() {
        const target = Math.min(MAX_DOTS, Math.max(MIN_DOTS, Math.round(viewW * viewH / AREA_PER_DOT)));
        if (target > dots.length) {
            const frag = document.createDocumentFragment();
            while (dots.length < target) frag.appendChild(addDot());
            container.appendChild(frag);
        } else {
            while (dots.length > target) dots.pop().el.remove();
        }
    }

    syncCount();

    // 窗口缩放：位置/速度按比例换算（不写 DOM），数量防抖后统一增删
    let timer;
    addEventListener('resize', () => {
        const oldRW = rangeW(), oldRH = rangeH();
        const newW = innerWidth, newH = innerHeight;
        const newRW = Math.max(newW - SIZE, 0), newRH = Math.max(newH - SIZE, 0);
        const speedK = speedScale(newW) / speedScale(viewW);

        if (oldRW > 0 && oldRH > 0) {
            for (const d of dots) {
                d.x = d.x / oldRW * newRW;
                d.y = d.y / oldRH * newRH;
                d.speed *= speedK;
            }
        }
        viewW = newW;
        viewH = newH;

        clearTimeout(timer);
        timer = setTimeout(syncCount, 120);
    });

    (function animate() {
        const w = rangeW(), h = rangeH();
        for (const d of dots) {
            d.x += d.vx * d.speed;
            d.y += d.vy * d.speed;
            if (d.x <= 0 || d.x >= w) { d.vx = -d.vx; d.x = Math.min(Math.max(d.x, 0), w); }
            if (d.y <= 0 || d.y >= h) { d.vy = -d.vy; d.y = Math.min(Math.max(d.y, 0), h); }
            d.el.style.transform = `translate3d(${d.x}px,${d.y}px,0)`;
        }
        requestAnimationFrame(animate);
    })();
})();
