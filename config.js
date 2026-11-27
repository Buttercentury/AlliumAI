// ===== ตั้งค่า AlliumAI (แก้ไฟล์นี้ไฟล์เดียว) =====
window.ALLIUM_CONFIG = {
  // ค่าจากการทดสอบโมเดล v2 (เซลล์ 5): เกณฑ์ dividing เลือกจากชุด val, nondividing ใช้ 0.25
  confDiv: 0.30,
  confNon: 0.25,
  imgsz: 1536,              // ขนาดภาพที่ใช้ตอนเทรนและทดสอบ v2
  toxicCut: 50,             // เป็นพิษต่อเซลล์เมื่อ MI ≤ 50% ของกลุ่มควบคุม (Asita & Matebesi, 2010)
  modelVersion: 'v2',
  // Firebase โปรเจกต์ alliumai-8f292 (ใช้ได้เมื่อเปิดแอปจาก GitHub Pages; ในลิงก์ claude.ai จะบันทึกในเครื่องแทน)
  firebase: {
    apiKey: "AIzaSyDIPVuvgwEp2hxUMX-TZzGClx6gH6m-2ZE",
    authDomain: "alliumai-8f292.firebaseapp.com",
    projectId: "alliumai-8f292",
    storageBucket: "alliumai-8f292.firebasestorage.app",
    messagingSenderId: "1065458077580",
    appId: "1:1065458077580:web:ac23d8165d1743aad950a9"
  }
};
