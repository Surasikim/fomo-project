# ☕ Pour Over CVA Studio

> Precision pour over brewing recipe system — CVA-informed, origin-aware

## 🚀 Deploy to GitHub Pages

### ขั้นตอนครั้งแรก

**1. แก้ไข `package.json`** — เปลี่ยน `YOUR_GITHUB_USERNAME` เป็น username GitHub ของคุณ:
```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/pour-over-cva"
```

**2. ติดตั้ง dependencies:**
```bash
npm install
```

**3. Push โค้ดขึ้น GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/pour-over-cva.git
git push -u origin main
```

**4. Deploy:**
```bash
npm run deploy
```

เว็บจะขึ้นที่: `https://YOUR_GITHUB_USERNAME.github.io/pour-over-cva`

---

### Deploy ครั้งต่อไป (เมื่อแก้โค้ด)

```bash
git add .
git commit -m "Update"
git push
npm run deploy
```

---

## 💻 รันใน Local

```bash
npm install
npm run dev
```

เปิด `http://localhost:5173`

---

## 🛠 Tech Stack

- React 18 + Vite
- CSS-in-JS (inline styles)
- gh-pages for deployment
