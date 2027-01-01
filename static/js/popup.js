/* 二维码弹窗 */
function setPopup(id, show) { document.getElementById(id)?.classList.toggle('show', show); }
function openPopup(id) { setPopup(id, true); }
function closePopup(id) { setPopup(id, false); }
document.querySelectorAll('.qr_popup').forEach(p => p.addEventListener('click', () => closePopup(p.id)));
