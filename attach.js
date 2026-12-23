/* ===================================================
 *  attach.js : แนบหลายไฟล์ในหน้าส่งหนังสือ
 *  เลือกเพิ่มได้หลายรอบ แสดงชื่อ/ขนาด และลบรายไฟล์ได้
 *  โหลดหลัง alert.js (หรือก่อน Boot.start())
 * =================================================== */
(function(){
  var IDS = ['sdFile', 'sdExtra'];
  var TOTAL_MB = 30;   // ขนาดรวมต่อการส่ง 1 ครั้ง (เผื่อข้อมูลบวมตอนแปลงเป็น base64)

  function fmt(n){
    return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
  }
  function key(f){ return f.name + '|' + f.size + '|' + f.lastModified; }

  /* เขียนรายการที่สะสมไว้กลับเข้า input เพื่อให้ readFiles() เดิมอ่านได้ครบ */
  function apply(input, files){
    var dt = new DataTransfer();
    files.forEach(function(f){ dt.items.add(f); });
    input.files = dt.files;
    input._picked = files;
    render(input);
  }

  function render(input){
    var box = $(input.id + '_list');
    if (!box){
      box = document.createElement('div');
      box.id = input.id + '_list';
      box.setAttribute('aria-live', 'polite');
      input.parentNode.appendChild(box);
    }
    var files = input._picked || [];
    box.innerHTML = !files.length ? '' :
      '<div class="small text-muted mt-2">เลือกแล้ว ' + files.length + ' ไฟล์ (ยังไม่ได้อัปโหลด)</div>' +
      '<ul class="list-group list-group-flush">' + files.map(function(f, i){
        return '<li class="list-group-item d-flex align-items-center gap-2 px-0 py-1 small">' +
          '<i class="bi bi-paperclip"></i>' +
          '<span class="text-break flex-grow-1">' + esc(f.name) + '</span>' +
          '<span class="text-muted text-nowrap">' + fmt(f.size) + '</span>' +
          '<button type="button" class="btn-close" data-i="' + i + '" aria-label="ลบ ' + esc(f.name) + '"></button></li>';
      }).join('') + '</ul>';

    box.querySelectorAll('.btn-close').forEach(function(b){
      b.onclick = function(){
        apply(input, input._picked.filter(function(_, i){ return i !== +b.dataset.i; }));
      };
    });
  }

  document.addEventListener('change', function(e){
    var input = e.target;
    if (IDS.indexOf(input.id) < 0) return;

    var files = (input._picked || []).slice();
    var allowed = input.accept.toLowerCase().split(',');
    var total = IDS.reduce(function(sum, id){
      return sum + (($(id) && $(id)._picked) || []).reduce(function(s, f){ return s + f.size; }, 0);
    }, 0);

    Array.prototype.forEach.call(input.files, function(f){
      if (files.some(function(x){ return key(x) === key(f); })) return;   // ไฟล์ซ้ำ
      var ext = '.' + f.name.split('.').pop().toLowerCase();
      if (allowed.indexOf(ext) < 0) return toast('ไม่รองรับไฟล์ ' + f.name, 'error');
      if (f.size > CFG.maxMB * 1048576) return toast(f.name + ' เกิน ' + CFG.maxMB + ' MB', 'error');
      if (total + f.size > TOTAL_MB * 1048576) return toast('ขนาดไฟล์รวมเกิน ' + TOTAL_MB + ' MB', 'error');
      total += f.size;
      files.push(f);
    });
    apply(input, files);
  });
})();
