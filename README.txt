FGI DAILY EXPENSE MANAGER v4.1 — README
======================================
Faisal Goraya Industry, Ali Pur Chattha | Tayyar: 30-11-2026

v4.1 MEIN NAYA (30-11-2026)
  - Income ki optional category (Settings > Income Categories se manage).
  - Report > Category: income + expense; category par tap = us ki entries + PDF / Image.
  - Dobara entry alert: "yeh 2nd / 3rd dafa hogi" + pehli entries ka waqt; list mein nishan.

v4 MEIN KYA THEEK / NAYA HUA
BUGS THEEK
  1. 🔒 Lock button kaam nahi karta tha — header ka design wala gola button ke upar tha
     aur tap rok leta tha. Ab theek.
  2. Raat 12 se subah 5 baje tak kal ki tareekh aati thi ("Future date allowed nahi").
     Ab Pakistan ka waqt.
  3. Lock screen se koi bhi naya PIN set kar sakta tha — ab pehle PURANA PIN zaroori.
  4. Secret question: jawab ka ek harf likhne se bhi khul jata tha — ab poora jawab.
  5. Edit karne se category khud "Petrol" ban jati thi (agar list se hata di ho) — ab wahi rahe.
     Edit mein payment ka tareeqa khud "Cash" nahi banta.
  6. Import: pehle poochta hai (file ka naam + kitni entries), abhi wala data mehfooz rakhta hai
     ("Import se pehle ka data wapas" button), aur ghalat file se data nahi mitta.
  7. Clear All Data: PIN zaroori, aur ek copy "wapas" ke liye mehfooz.
NAYA
  - Dashboard: "Is Mahine" — Income, Expense, Bachat + category wise kharcha (bar ke saath),
    pichle mahine ka kharcha. Recent entry par tap = edit.
  - Report: Aaj / Kal / Is hafte / Is mahine / Pichla mahina / Sab, search box, aur tab:
    Sab · Income · Expense · Category · Customer · Cash/Online. Phone par list (table bahar nahi).
  - Asal PDF (A4, har page par header, page number) — pehle preview, phir Download / Share.
  - HD Image. Dono INTERNET KE BAGHAIR (fonts aur libraries app ke andar).
  - Kharche mein: "Kaise diya" (Cash/Online/...) aur "Kis ko diya" (optional).
  - Bill / raseed photo kharche par (optional, max 3) — app ke andar, backup mein shamil.
  - Customer / "kis ko diya" naam ki suggestions purane naamon se.
  - Wahi din + wahi raqam dobara darj karne par pehle poochta hai.
  - Backup ki yaad dahani (7 din se zyada ho to). File ka naam: Expense_FGI_Backup_30-11-2026.json
    Report: Expense_FGI_..._.pdf / .png — Downloads mein "Expense" se dhoondein.
  - App 5 minute background mein rahe to khud lock.
  - Phone ka auto-translate band.

PURANA DATA: bilkul mehfooz. Update se kuch nahi mitega (IndexedDB wahi hai).

GITHUB PAR UPLOAD (repo: Fgi-daily-expens)
  Saari files is ZIP se daalein:
    index.html, sw.js, manifest.json, README.txt, "FGI Expense v4.1 Test Report.txt",
    lib/ folder (5 files), fonts/ folder (6 files), icons (purane hi hain).
  Upload se PEHLE app se ek Backup le lein (Settings > Export Backup).

PHONE PAR UPDATE
  App 1-2 dafa band karke kholein. Settings ke neeche "v4.1" likha aana chahiye.
