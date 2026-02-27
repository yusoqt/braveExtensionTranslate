# Translator Sidebar Extension

Extension สำหรับ Brave / Chrome ที่ช่วยแปลภาษาผ่าน Sidebar ได้อย่างรวดเร็ว

## ฟีเจอร์

- แปลภาษาได้ 11 ภาษา (ไทย, อังกฤษ, จีน, ญี่ปุ่น, เกาหลี, สเปน, ฝรั่งเศส, เยอรมัน, รัสเซีย, อาหรับ, เวียดนาม)
- ตรวจจับภาษาต้นทางอัตโนมัติ
- สลับภาษาต้นทาง/ปลายทางได้ในคลิกเดียว
- กด `Enter` เพื่อแปลทันที (`Shift+Enter` สำหรับขึ้นบรรทัดใหม่)
- คัดลอกผลการแปลได้ในคลิกเดียว
- จดจำการตั้งค่าภาษาล่าสุดโดยอัตโนมัติ

## โครงสร้างไฟล์

```
braveExtension/
├── manifest.json       # ตั้งค่า Extension (Manifest V3)
├── sidepanel.html      # หน้า UI ของ Sidebar
├── sidepanel.js        # Logic การทำงาน
├── styles.css          # สไตล์ CSS
└── icon-generator.html # เครื่องมือสร้างไอคอน
```

## วิธีติดตั้ง

1. เปิด Brave แล้วไปที่ `brave://extensions/`
2. เปิดใช้งาน **Developer mode** (มุมบนขวา)
3. คลิก **Load unpacked** แล้วเลือกโฟลเดอร์ `braveExtension`
4. คลิกไอคอน Extension แล้วเลือก **Open Translator Sidebar**

## เทคโนโลยี

- Manifest V3
- Google Translate API (unofficial)
- Chrome Storage API
