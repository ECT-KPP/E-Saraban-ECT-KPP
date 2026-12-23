/* ===================================================
 *  files.js : อ่านไฟล์แนบ และ เปิด/ดาวน์โหลดไฟล์
 *  โหลดหลัง core.js
 * =================================================== */

/** อ่านไฟล์จาก <input type=file> เป็น base64 พร้อมตรวจขนาด */
function readFiles(input){
  var files = Array.prototype.slice.call((input && input.files) || []);
  var max = Number(CFG.maxMB) * 1048576;
  return Promise.all(files.map(function(f){
    if (f.size > max) return Promise.reject(new Error('ไฟล์ ' + f.name + ' เกิน ' + CFG.maxMB + ' MB'));
    return new Promise(function(res, rej){
      var r = new FileReader();
      r.onload = function(){ res({name: f.name, mime: f.type, data: r.result.split(',')[1]}); };
      r.onerror = function(){ rej(new Error('อ่านไฟล์ ' + f.name + ' ไม่สำเร็จ')); };
      r.readAsDataURL(f);
    });
  }));
}

/** ดาวน์โหลด/เปิดไฟล์ผ่าน API (ตรวจสิทธิ์ที่ server) */
function openFile(fileId, download){
  toast('กำลังเตรียมไฟล์...', 'info');
  API('file.get', {fileId: fileId}).then(function(f){
    var bin = atob(f.b64), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([arr], {type: f.mime}));
    var a = document.createElement('a');
    a.href = url;
    if (download) { a.download = f.name; } else { a.target = '_blank'; }
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 60000);
  }).catch(function(e){ toast(e.message, 'error'); });
}
