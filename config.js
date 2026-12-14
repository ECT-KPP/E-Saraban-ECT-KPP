// วาง URL ของ Web App (ลงท้าย /exec) ห้ามใส่รหัสผ่านหรือ Token ใดๆ ในไฟล์นี้
const API_URL = 'https://script.google.com/macros/s/AKfycbw6-SCotdLDId1_j-spqXybWjnp-B3hKuYn6nWggNb5ok7z7RBWHtBfLKgQTUft7aBv/exec';
const IDLE_MINUTES = 60;   // ไม่ใช้งานเกินนี้ ออกจากระบบอัตโนมัติ
var CFG = {
  appName: 'ระบบสารบรรณรับ-ส่งหนังสือ',
  orgName: 'สำนักงานคณะกรรมการการเลือกตั้งประจำจังหวัดกำแพงเพชร',
  prefix: 'ที่ ลต (กพ) ',
  color: '#17458f',
  maxMB: 10
};
 
