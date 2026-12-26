/* 二维码弹窗开关 */
function setPopup(id, show) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('show', show);
}

function openPopup(id) { setPopup(id, true); }
function closePopup(id) { setPopup(id, false); }

/* 点击弹窗任意位置关闭 */
document.querySelectorAll('.qr_popup').forEach((popup) => {
    popup.addEventListener('click', () => closePopup(popup.id));
});
