const URL_SHEET = 'https://script.google.com/macros/s/AKfycbyvD0zDCNXH-15ZckabXF4S7_3X2DTM18Nx5tmF8dBHba27NBZlHMzBlOaDsXomumYq/exec';
const f = document.getElementById('f'), msg = document.getElementById('msg');
f.onsubmit = async e => {
  e.preventDefault();
  const btn = f.querySelector('button');
  btn.disabled = true; msg.textContent = 'กำลังส่ง...';
  try {
    const r = await fetch(URL_SHEET, {method:'POST', body:new URLSearchParams(new FormData(f))});
    if ((await r.text()) !== 'ok') throw 0;
    msg.textContent = 'ส่งข้อมูลเรียบร้อย'; f.reset();
  } catch { msg.textContent = 'ส่งไม่สำเร็จ กรุณาตรวจสอบ URL หรืออินเทอร์เน็ต'; }
  btn.disabled = false;
};
