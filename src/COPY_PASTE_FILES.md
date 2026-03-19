# 📋 Copy & Paste Guide - All Files

Copy each file below into VS Code. Follow the order!

---

## ✅ Step 1: Create Base Project

```bash
# In your terminal:
npm create vite@latest jcash-wallet -- --template react-ts
cd jcash-wallet
npm install
npm install motion lucide-react react-slick
npm install -D @types/react-slick
```

---

## ✅ Step 2: Delete Default Files

In VS Code, delete these files:
- `src/App.css`
- `src/index.css`

---

## ✅ Step 3: Create These Files

### Create: `src/main.tsx`
Replace the entire content with:

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

Now I'll show you where to find and copy each component file from Figma Make...

---

## 🎯 How to Copy from Figma Make

### For Each File:

1. **In Figma Make interface**, look for the file tree on the left side
2. **Click on a file** (e.g., `App.tsx`)
3. **Select all the code** in the editor (Ctrl+A or Cmd+A)
4. **Copy it** (Ctrl+C or Cmd+C)
5. **In VS Code**, create the same file
6. **Paste the code** (Ctrl+V or Cmd+V)
7. **Save** (Ctrl+S or Cmd+S)

---

## 📂 Files You Need to Copy (in order):

### Priority 1 - Core Files (Copy First):
1. ✅ `src/styles/globals.css` - Styling (Copy this FIRST!)
2. ✅ `src/App.tsx` - Main router
3. ✅ `src/components/PaymentLogos.tsx` - Logo components

### Priority 2 - Page Files:
4. ✅ `src/components/LandingPage.tsx`
5. ✅ `src/components/DownloadPage.tsx`
6. ✅ `src/components/SignInPage.tsx`
7. ✅ `src/components/CreateAccountPage.tsx`
8. ✅ `src/components/Dashboard.tsx`
9. ✅ `src/components/AddMoneyPage.tsx`
10. ✅ `src/components/PaymentMethodsPage.tsx`
11. ✅ `src/components/TransactionHistoryPage.tsx`
12. ✅ `src/components/ProfilePage.tsx`

---

## 🔍 Can't Find the File Explorer?

If you don't see the file list in Figma Make, try:

1. **Look for these icons/buttons:**
   - 📁 Folder icon
   - 🗂️ Files panel
   - ☰ Menu icon
   - < > Code icon

2. **Check the top menu bar** for:
   - "Files"
   - "Explorer"
   - "Project"

3. **Look on the LEFT sidebar** for a file tree

---

## 🚨 If You STILL Can't Find Files

I'll give you ALL the code right here! Just tell me and I'll send you:
- Complete code for each file
- Ready to copy & paste
- In the right order

---

## ✅ After Copying All Files

Run this in VS Code terminal:

```bash
npm run dev
```

Visit: http://localhost:5173

You should see your JCASH wallet working! 🎉

---

Need me to send you the complete code for each file? Just say "Yes, send me all the code" and I'll provide every file ready to copy!
